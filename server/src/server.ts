import * as Deps from '@/routes/dependencies/dependencies';
import * as Config from "@/config";
import * as StringHelpers from '@/utils/string-helpers';
import express, { Application } from 'express';
import apiRouter from '@/routes/apiRoutes';
import authentication from "@/middleware/authentication";
import finalize from "@/middleware/finalize";
import logger from "@/middleware/logger";
import handleError from "@/middleware/handleError";
import bodyParser from "body-parser";
import cors from 'cors';
import { Colors } from "@/generics/enums/color-enums";
import { initializeServerParams } from "@/middleware/initializeServerParams";

const app: Application = express();
const PORT = Config.DB_CONFIG.SERVER.PORT;

app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(cors({ origin: Config.CORS_ORIGIN, credentials: true }));

app.use('/api', Deps.depDB, authentication, initializeServerParams, apiRouter, handleError, logger, finalize);

app.listen(PORT, () => {
  console.log(StringHelpers.logger(`Server running on port ${PORT}`, Colors.YELLOW));
});

// TODO: Passport Logic - implement later
// import passport from 'passport';
// app.use(passport.initialize());
// app.use(passport.session());
// var LocalStrategy = require('passport-local');
// passport.serializeUser((user, done) => {
//   done(null, user);
// });
// passport.deserializeUser((user, done) => {
//   done(null, user as any);
// });
// passport.use(new LocalStrategy({ integrated: true }, (profile, done) => {
//   var user = {
//     id: profile.id
//   };
//   done(null, user);
// }));
// app.all("*", passport.authenticate("WindowsAuthentication"), function (request, response, next) {
//   next();
// });