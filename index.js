import express from 'express';
import Router from './routes/tasks.js';
import dotenv from "dotenv";
import morgan from "morgan";
import {errorFromRoute, methodNotFound} from './middlewares/errThrowing.js'
import { reqCount, rateLimiting, errReqCount } from './matric/matriculation.js';

dotenv.config();

const app = express();

app.use(morgan('dev'));
// app.disable('etag'); --//-- to stop sending 304(cache request from browser)
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(reqCount);
app.use(rateLimiting);
app.use('/', Router);

app.use(methodNotFound)
app.use(errReqCount);
app.use(errorFromRoute)

const port = process.env.PORT || 3000;
app.listen(3000);