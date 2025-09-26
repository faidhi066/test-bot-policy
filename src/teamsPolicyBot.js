const {
  CardFactory,
  TurnContext,
  TeamsActivityHandler,
  ActivityTypes,
} = require("botbuilder");

// const { client, createMongoFeedback } = require("./utils/callMongoDb");

// const { createAnswerJSON, createAnswerWoSourceJSON } = require('./utils/createAdaptiveCard');
const {
  createAnswerJSONV3,
  createAnswerWoSourceJSONV3,
} = require("./utils/createAdaptiveCardv3");
const {
  generateAnswerPolicyV4,
  clearAnswerPolicy,
} = require("./utils/callAppService");
const greetJSON = require("./assets/greet-card.json");
const {
  createAnswerWoSourceJSONV3woAI,
  createAnswerJSONwoAI,
} = require("./utils/createAdaptiveCardwoAI");

const { SharedState } = require("./utils/sharedState");

const CONVERSATION_DATA_PROPERTY = "conversationData";
const USER_PROFILE_PROPERTY = "userProfile";

class TeamsPolicyBot extends TeamsActivityHandler {
  constructor(conversationState, userState) {
    super();
    // Create instance of SharedState class
    this.sharedInstance = SharedState.getInstance();
    this.conversationId;

    // Create the state property accessors for the conversation data and user profile.
    this.conversationDataAccessor = conversationState.createProperty(
      CONVERSATION_DATA_PROPERTY
    );
    this.userProfileAccessor = userState.createProperty(USER_PROFILE_PROPERTY);

    // The state management objects for the conversation and user state.
    this.conversationState = conversationState;
    this.userState = userState;

    this.onMessage(async (context, next) => {
      console.log(
        "Is conversation the same: ",
        this.conversationId === context.activity.id
      );
      if (this.conversationId !== context.activity.id) {
        let feature = "botloading";

        this.conversationId = context.activity.id;

        // Set the feature in turnState
        context.turnState.set("feature", feature);

        await context.sendActivity({ type: ActivityTypes.Typing });

        const userProfile = await this.userProfileAccessor.get(context, {});
        const conversationData = await this.conversationDataAccessor.get(
          context,
          { v3Flag: false }
        );

        console.log("Running with Message Activity.");
        // console.log(context.activity);

        // Extract the user's object ID
        const userId = context.activity.from.aadObjectId;

        // Log or use the user's object ID
        console.log(`User's Object ID: ${userId}`);

        // USER sends message
        if (context.activity.text != null) {
          const removedMentionText = TurnContext.removeRecipientMention(
            context.activity
          );
          const txt = removedMentionText.replace(/\n|\r/g, "").trim();
          // await context.sendActivity(`Echo: ${txt}`);

          if (txt === "/clear") {
            feature = "/clear";
            // Set the feature in turnState
            context.turnState.set("feature", feature);
            let policyResponse;

            try {
              policyResponse = await clearAnswerPolicy(userId);
              if (policyResponse.status === 0) {
                if (this.sharedInstance.getSendFlag()) {
                  await context.sendActivity("No history found.");
                }
              } else if (policyResponse.status === 1) {
                if (this.sharedInstance.getSendFlag()) {
                  await context.sendActivity("History successfully cleared.");
                }
              }

              const greetCard = CardFactory.adaptiveCard(greetJSON);
              if (this.sharedInstance.getSendFlag()) {
                await context.sendActivity({ attachments: [greetCard] });
              }
            } catch (error) {
              console.log(error);

              if (this.sharedInstance.getSendFlag()) {
                await context.sendActivity(
                  "⚠️ Sorry, the bot can't talk for a while. Please reach out to Helpdesk for assistance."
                );
              }
            }
          } else if (
            txt === "hello" ||
            txt === "Hello" ||
            txt === "helo" ||
            txt === "Helo" ||
            txt === "good morning" ||
            txt === "Good morning" ||
            txt === "good evening" ||
            txt === "Good evening" ||
            txt === "good afternoon" ||
            txt === "Good afternoon" ||
            txt === "hi" ||
            txt === "Hi"
          ) {
            feature = "greet";
            // Set the feature in turnState
            context.turnState.set("feature", feature);

            try {
              await generateAnswerPolicyV4(txt, userId);
              await this.checkDuplicate(
                await context.sendActivity({
                  type: ActivityTypes.Message,
                  text: "Hello! How can I assist you with your queries regarding policy documents published by Bank Negara Malaysia or the banking and finance industry?",
                })
              );
            } catch (error) {
              console.error(error);
              await this.checkDuplicate(
                await context.sendActivity(
                  "⚠️ Sorry, the bot can't talk for a while. Please reach out to Helpdesk for assistance."
                )
              );
            }
          } else {
            feature = "normal";
            // Set the feature in turnState
            context.turnState.set("feature", feature);

            try {
              const gptResponse = await generateAnswerPolicyV4(txt, userId);

              // const gptResponse = "ConnectionError: HTTPConnectionPool(host='127.0.0.1', port=8000): Max retries exceeded with url: /api/v2/policygpt_completions (Caused by NewConnectionError('<urllib3.connection.HTTPConnection object at 0x0000021DAE1D7E80>: Failed to establish a new connection: [WinError 10061] No connection could be made because the target machine actively refused it')) has context menu"

              // statusCode
              if (gptResponse.statusCode === 200) {
                // ANSWER
                const answer = gptResponse.data.answer;
                // SOURCES
                let sourcesList = gptResponse.data.sources.slice(0, 5);

                // IF sources not empty and IF by accident return empty array
                if (sourcesList && sourcesList.length > 0) {
                  const formattedLinks = sourcesList.map((source) => {
                    const links = source.pages.map((page, index) => {
                      return `[${page}](${source.link[index]})`;
                    });
                    return links.join(", ");
                  });

                  console.log(formattedLinks);
                  console.log(sourcesList[0].source);
                  console.log(sourcesList[0].date);

                  // Create Adaptive Card JSON Payload
                  // const answerCardJSON = createAnswerJSONV3(
                  //   answer,
                  //   sourcesList,
                  //   formattedLinks
                  // );
                  const answerCardJSON = createAnswerJSONwoAI(
                    answer,
                    sourcesList,
                    formattedLinks
                  );
                  // Create Adaptive Card
                  const answerCard = CardFactory.adaptiveCard(answerCardJSON);
                  // Send to user: answer, sources, disclaimer
                  await this.checkDuplicate(
                    await context.sendActivity({
                      attachments: [answerCard],
                      // channelData: {
                      //   feedbackLoopEnabled: true,
                      // },
                      entities: [
                        {
                          type: "https://schema.org/Message",
                          "@type": "Message",
                          "@context": "https://schema.org",
                          additionalType: ["AIGeneratedContent"], // Enables AI label
                        },
                      ],
                    })
                  );
                } else {
                  // Create Adaptive Card JSON Payload
                  // const answerCardJSON = createAnswerWoSourceJSONV3(answer);
                  const answerCardJSON = createAnswerWoSourceJSONV3woAI(answer);
                  // Create Adaptive Card
                  const answerCard = CardFactory.adaptiveCard(answerCardJSON);
                  // Send to user: answer, sources, disclaimer
                  await this.checkDuplicate(
                    await context.sendActivity({
                      attachments: [answerCard],
                      // channelData: {
                      //   feedbackLoopEnabled: true,
                      // },
                      entities: [
                        {
                          type: "https://schema.org/Message",
                          "@type": "Message",
                          "@context": "https://schema.org",
                          additionalType: ["AIGeneratedContent"], // Enables AI label
                        },
                      ],
                    })
                  );
                }
              } else if (
                gptResponse.statusCode === 400 ||
                gptResponse.statusCode === 404 ||
                gptResponse.statusCode === 500
              ) {
                console.log(gptResponse.errorMessage);

                // Sending error message for 400, 404, 500
                await this.checkDuplicate(
                  await context.sendActivity(gptResponse.errorMessage)
                );
              } else {
                console.log(gptResponse.errorMessage);
                // Sending unexpected error message
                await this.checkDuplicate(
                  await context.sendActivity(
                    "⚠️ Sorry, the bot can't talk for a while. Please reach out to Helpdesk for assistance."
                  )
                );
              }
            } catch (error) {
              await this.checkDuplicate(
                await context.sendActivity(
                  "⚠️ Sorry, the bot can't talk for a while. Please reach out to Helpdesk for assistance."
                )
              );
            }
          }
          // USER submits adaptive card
        } else if (context.activity.value != null) {
          // USER uploads an attachment
        } else if (
          context.activity.attachments &&
          context.activity.attachments.length > 0
        )
          await this.checkDuplicate(
            await context.sendActivity(
              "Sorry, we do not support file upload at the moment."
            )
          );
        // By calling next() you ensure that the next BotHandler is run.
        await next();
      }
    });

    // Listen to MembersAdded event, view https://docs.microsoft.com/en-us/microsoftteams/platform/resources/bot-v3/bots-notifications for more events
    this.onMembersAdded(async (context, next) => {
      let feature = "firsttimeadd";
      // Set the feature in turnState
      context.turnState.set("feature", feature);

      const membersAdded = context.activity.membersAdded;
      for (let cnt = 0; cnt < membersAdded.length; cnt++) {
        if (membersAdded[cnt].id) {
          const greetCard = CardFactory.adaptiveCard(greetJSON);
          await this.checkDuplicate(
            await context.sendActivity({ attachments: [greetCard] })
          );
          // await context.sendActivity(
          //   "Hello there. Ask me any questions regarding BNM policies."
          // );
          break;
        }
      }
      await next();
    });
  }

  async onInvokeActivity(context) {
    let feature = "invokefeedback";
    // Set the feature in turnState
    context.turnState.set("feature", feature);

    const userId = context.activity.from.aadObjectId;
    const timestamp = new Date().toISOString(); // Get the current date and time in ISO format
    try {
      switch (context.activity.name) {
        case "message/submitAction":
          if (
            JSON.parse(context.activity.value.actionValue.feedback).feedbackText
              .length > 5000
          ) {
            return await context.sendActivity(
              "Sorry, your feedback exceeds 5k characters. Please try again."
            );
          }
          const feedback = {
            name: `${userId}`,
            reaction: context.activity.value.actionValue.reaction,
            feedback: JSON.parse(context.activity.value.actionValue.feedback)
              .feedbackText,
            time: `${timestamp}`,
            bot: "PolicyGPT-test",
          };
          createMongoFeedback(feedback)
            .then(() => console.log("Feedback update completed successfully"))
            .catch(console.error)
            .finally(() => client.close());
          return await context.sendActivity("Thank you for the feedback!");
        default:
          return {
            status: 200,
            body: `Unknown invoke activity handled as default- ${context.activity.name}`,
          };
      }
    } catch (error) {
      console.error("INVOKE FEEDBACK ERROR: ", error);
      logger.error(
        JSON.stringify({
          timestamp: new Date().toISOString(),
          type: "bot-error",
          userId: context.activity.from.aadObjectId,
          feature: context.turnState.get("feature"),
          errorMessage: error.message,
          stack: error.stack,
          message: context.activity.text || "N/A",
          id: context.activity.id,
        })
      );
      return {
        status: 500,
        body: `Invoke activity received- ${context.activity.name}`,
      };
    }
  }

  async checkDuplicate(value) {
    if (this.sharedInstance.getSendFlag()) {
      return value;
    }
  }
}

module.exports.TeamsPolicyBot = TeamsPolicyBot;
