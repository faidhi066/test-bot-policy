const { ActivityHandler, ActivityTypes, TurnContext } = require("botbuilder");
const winston = require("winston");
require("winston-daily-rotate-file");
const path = require("path");

const { SharedState } = require("../utils/sharedState");

// Configure Winston logger with daily rotation and 30-day retention
const logger = winston.createLogger({
  level: "info",
  format: winston.format.combine(
    winston.format.timestamp(),
    winston.format.printf(({ timestamp, level, message }) => {
      return `${timestamp} [${level.toUpperCase()}]: ${message}`;
    })
  ),
  transports: [
    // new winston.transports.Console(),
    new winston.transports.DailyRotateFile({
      filename: path.join(process.cwd(), "logs/%DATE%-combined.log"),
      datePattern: "YYYY-MM-DD",
      maxFiles: "30d", // Keep logs for 30 days
    }),
    new winston.transports.DailyRotateFile({
      filename: path.join(process.cwd(), "logs/%DATE%-error.log"),
      datePattern: "YYYY-MM-DD",
      maxFiles: "30d", // Keep logs for 30 days
      level: "error",
    }),
  ],
});

// changing feature to another feature can let to the logging become incorrect
// so need to manually set when first time changing
function checkBotIntentionTrigger(context) {
  const text = context.activity.text ? context.activity.text.trim() : null;
  const feature = context.turnState.get("feature");

  if (text != null && feature != "normal") {
    if (
      text === "hello" ||
      text == "good morning" ||
      text == "how are you doing" ||
      text == "hi"
    ) {
      return "greet";
    } else {
      return "normal";
    }
  } else if (context.activity.value != null && feature != "/options") {
    return "/options";
  } else if (
    context.activity.attachments &&
    context.activity.attachments.length > 0 &&
    feature != "fileupload"
  ) {
    return "fileupload";
  } else {
    return feature;
  }
}

// Custom middleware to log messages
class LoggingMiddleware {
  constructor(){
    this.sharedState = SharedState.getInstance();
  }
  async onTurn(context, next) {
    console.log("Logging");
    console.log(context);
    // try {
    // Log outgoing messages
    context.onSendActivities(async (context, activities, next) => {
      const feature = context.turnState.get("feature") || "unknown";
      activities.forEach((activity) => {
        const logEntry = {
          timestamp: new Date().toISOString(),
          type: "bot",
          userId: context.activity.from.aadObjectId,
          feature: feature,
          message: activity.text || activity.attachments?.[0].content.body[0].text || "N/A",
          id: activity.replyToId || "N/A",
        };
        logger.info(JSON.stringify(logEntry));
        if(activity.text === undefined){
          this.sharedState.setSendFlag(true);
        }
        
        if(activity.attachments?.[0].content.body[0].text && this.sharedState.getPrevId() !== activity.replyToId) {
          this.sharedState.setPrevId(activity.replyToId);
          this.sharedState.setSendFlag(false);
        } 
      });
      await next();
    });

    // Log incoming user messages
    if (context.activity.type === ActivityTypes.Message) {
      const feature = context.activity.value
        ? context.activity.id
        : context.turnState.get("feature");
      const logEntry = {
        timestamp: new Date().toISOString(),
        type: "user",
        userId: context.activity.from.aadObjectId,
        feature: checkBotIntentionTrigger(context),
        message:
          context.activity.text ||
          context.activity.value ||
          context.activity.attachments?.[0],
        id: context.activity.id || "N/A",
      };
      logger.info(JSON.stringify(logEntry));
    }
    await next();
    // } catch (error) {
    // Log the error along with the feature and user message that caused it
    // const feature = context.turnState.get("feature") || "unknown";
    // logger.error(
    //   JSON.stringify({
    //     timestamp: new Date().toISOString(),
    //     type: "user-error",
    //     message: error.message,
    //     stack: error.stack,
    //     feature: feature,
    //     userActivity: {
    //       id: context.activity.id || "N/A",
    //       message: context.activity.text || "N/A",
    //       from:
    //         context.activity.from.name ||
    //         context.activity.from.id ||
    //         "Unknown",
    //     },
    //   })
    // );
    // throw error; // Re-throw the error to allow further processing
  }
  // }
}

module.exports.logger = logger;
module.exports.LoggingMiddleware = LoggingMiddleware;
