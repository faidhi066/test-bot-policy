// AuthMiddleware.js
// for prod, process.env needs to be changed, email needs to be changed in .env
const { TeamsInfo } = require("botbuilder");
require("dotenv").config();

class AuthMiddleware {
  async onTurn(context, next) {
    if (!context) {
      throw new Error("Context is returning null");
    }

    const incomingTenantId = context.activity.conversation.tenantId;
    const channel = context.activity.channelId;
    const member = await TeamsInfo.getMember(context, context.activity.from.id);
    const email = member.email;

    console.log("Channel: ", channel);
    console.log("Email: ", email);
    console.log("TenantId: ", incomingTenantId);

    const endEmailTest = process.env.END_EMAIL_TEST;
    const endEmailTest2 = process.env.END_EMAIL_TEST_2;
    const tenantIdTest = process.env.TENANT_ID_TEST;

    // same tenant
    // email end with @microsft.com
    // channel is it coming from teams
    if (
      !(
        incomingTenantId === tenantIdTest &&
        (email.endsWith(endEmailTest) || email.endsWith(endEmailTest2)) &&
        channel === "msteams"
      )
    ) {
      throw new Error("AccessDenied");
    }

    await next();
  }
}

// module.exports  = AuthMiddleware;
module.exports.AuthMiddleware = AuthMiddleware;
