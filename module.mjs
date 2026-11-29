// @ts-check
import { appRoot } from "@prisma/composer";
import singBoxService from "./service.mjs";

export default appRoot("111", ({ provision }) => {
  provision(singBoxService, { id: "singbox" });
});
