#!/usr/bin/env node
import foxfire from "foxfire";
import profile from "../profile.mts";

foxfire({
  args: [!!process.env.FIREFOX_DEBUGGER ? "-jsdebugger" : ""],
  profileOptions: profile
})
