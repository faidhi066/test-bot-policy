// const { notificationApp } = require("./internal/initialize");
const { TeamsPolicyBot } = require("./teamsPolicyBot");
const { AuthMiddleware } = require("./middleware/authMiddleware"); // Import your middleware
const restify = require("restify");

const {
  CloudAdapter,
  ConfigurationServiceClientCredentialFactory,
  ConfigurationBotFrameworkAuthentication,
  MemoryStorage,
  ConversationState,
  UserState,
} = require("botbuilder");
const config = require("./internal/config");
const { LoggingMiddleware } = require("./middleware/loggingMiddleware");

const memoryStorage = new MemoryStorage();

// Create conversation and user state with in-memory storage provider.
const conversationState = new ConversationState(memoryStorage);
const userState = new UserState(memoryStorage);

// Create adapter.
// See https://aka.ms/about-bot-adapter to learn more about adapters.
const credentialsFactory = new ConfigurationServiceClientCredentialFactory({
  MicrosoftAppId: config.botId,
  MicrosoftAppPassword: config.botPassword,
  MicrosoftAppType: "MultiTenant",
});

const botFrameworkAuthentication = new ConfigurationBotFrameworkAuthentication(
  {},
  credentialsFactory
);

process.env.NODE_TLS_REJECT_UNAUTHORIZED = "0";

// See https://aka.ms/about-bot-adapter to learn more about how bots work.
const adapter = new CloudAdapter(botFrameworkAuthentication);

// Register middleware to check user ID
adapter.use(new AuthMiddleware(process.env.MicrosoftAppTenantId));

// Middleware to logging
adapter.use(new LoggingMiddleware());

adapter.onTurnError = async (context, error) => {
  // This check writes out errors to console log .vs. app insights.
  // NOTE: In production environment, you should consider logging this to Azure
  //       application insights. See https://aka.ms/bottelemetry for telemetry
  //       configuration instructions.
  console.error(`\n [onTurnError] unhandled error: ${error}`);

  // Send a trace activity, which will be displayed in Bot Framework Emulator
  await context.sendTraceActivity(
    "OnTurnError Trace",
    `${error}`,
    "https://www.botframework.com/schemas/error",
    "TurnError"
  );

  if (error.message == "AccessDenied") {
    console.log("Access Denied");
    return;
  }
  // Uncomment below commented line for local debugging..
  // await context.sendActivity(`Sorry, it looks like something went wrong. Exception Caught: ${error}`);

  // Note: Since this Messaging Extension does not have the messageTeamMembers permission
  // in the manifest, the bot will not be allowed to message users.
};

// Create HTTP server.
const server = restify.createServer();
server.use(restify.plugins.bodyParser());
server.listen(process.env.port || process.env.PORT || 3978, () => {
  console.log(`\nApp Started, ${server.name} listening to ${server.url}`);
});

// HTTP trigger to send notification. You need to add authentication / authorization for this API. Refer https://aka.ms/teamsfx-notification for more details.
// server.post(
//   "/api/notification",
//   restify.plugins.queryParser(),
//   restify.plugins.bodyParser(), // Add more parsers if needed
//   async (req, res) => {
//     const pageSize = 100;
//     let continuationToken = undefined;
//     do {
//       const pagedData = await notificationApp.notification.getPagedInstallations(
//         pageSize,
//         continuationToken
//       );
//       const installations = pagedData.data;
//       continuationToken = pagedData.continuationToken;

//       for (const target of installations) {
//         await target.sendAdaptiveCard(
//           AdaptiveCards.declare(notificationTemplate).render({
//             title: "New Event Occurred!",
//             appName: "Contoso App Notification",
//             description: `This is a sample http-triggered notification to ${target.type}`,
//             notificationUrl: "https://aka.ms/teamsfx-notification-new",
//           })
//         );

//         /****** To distinguish different target types ******/
//         /** "Channel" means this bot is installed to a Team (default to notify General channel)
//         if (target.type === NotificationTargetType.Channel) {
//           // Directly notify the Team (to the default General channel)
//           await target.sendAdaptiveCard(...);

//           // List all channels in the Team then notify each channel
//           const channels = await target.channels();
//           for (const channel of channels) {
//             await channel.sendAdaptiveCard(...);
//           }

//           // List all members in the Team then notify each member
//           const pageSize = 100;
//           let continuationToken = undefined;
//           do {
//             const pagedData = await target.getPagedMembers(pageSize, continuationToken);
//             const members = pagedData.data;
//             continuationToken = pagedData.continuationToken;

//             for (const member of members) {
//               await member.sendAdaptiveCard(...);
//             }
//           } while (continuationToken);
//         }
//         **/

//         /** "Group" means this bot is installed to a Group Chat
//         if (target.type === NotificationTargetType.Group) {
//           // Directly notify the Group Chat
//           await target.sendAdaptiveCard(...);

//           // List all members in the Group Chat then notify each member
//           const pageSize = 100;
//           let continuationToken = undefined;
//           do {
//             const pagedData = await target.getPagedMembers(pageSize, continuationToken);
//             const members = pagedData.data;
//             continuationToken = pagedData.continuationToken;

//             for (const member of members) {
//               await member.sendAdaptiveCard(...);
//             }
//           } while (continuationToken);
//         }
//         **/

//         /** "Person" means this bot is installed as a Personal app
//         if (target.type === NotificationTargetType.Person) {
//           // Directly notify the individual person
//           await target.sendAdaptiveCard(...);
//         }
//         **/
//       }
//     } while (continuationToken);

//     /** You can also find someone and notify the individual person
//     const member = await notificationApp.notification.findMember(
//       async (m) => m.account.email === "someone@contoso.com"
//     );
//     await member?.sendAdaptiveCard(...);
//     **/

//     /** Or find multiple people and notify the
//     const members = await notificationApp.notification.findAllMembers(
//       async (m) => m.account.email?.startsWith("test")
//     );
//     for (const member of members) {
//       await member.sendAdaptiveCard(...);
//     }
//     **/

//     res.json({});
//   }
// );

// Bot Framework message handler.
const teamsBot = new TeamsPolicyBot(conversationState, userState);
server.post("/api/messages", async (req, res) => {
  await adapter.process(req, res, (context) => teamsBot.run(context));
  // await notificationApp.requestHandler(req, res, async (context) => {
  //   await teamsBot.run(context);
  // });
});
