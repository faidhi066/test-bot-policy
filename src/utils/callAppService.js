const fetch = require("node-fetch");

/**
 * Generates answer from Azure App Service.
 * @param {String} prompt - Question from the user.
 * @returns {Object} The answer and sources document name.
 */
async function generateAnswerPolicyV4(prompt, user) {
  console.log(`Policy v4 API triggered`);

  const url =
    "https://as-genai-webapp-test-sg-001.azurewebsites.net/api/v5/policybot/completions/";
  const headers = {
    "Content-Type": "application/json",
    "X-PolicyGPT-key":
      "KzqstCtSBjJUmY4WBUzLhpe0CnW7DsIsdu/nzu8ukVHuOc7Ckzae/Ah3jdy3JXNG5aIk5QkMeMKTIHLr761YZw==",
  };
  const body = {
    question: prompt,
    user: user,
  };
  console.log(body);

  try {
    const response = await fetch(url, {
      method: "POST",
      headers: headers,
      body: JSON.stringify(body),
    });

    // if(!response.ok){
    //   throw new Error(`HTTP error! Status: ${response.status}`);
    // }

    const data = await response.json();
    console.log(data);
    return data;
  } catch (error) {
    console.error(error);
    return error;
  }
}

async function clearAnswerPolicy(user) {
  console.log(`Policy clear answer API triggered`);

  const url =
    "https://as-genai-webapp-test-sg-001.azurewebsites.net/api/clear/";
  const headers = {
    "Content-Type": "application/json",
    "X-PolicyGPT-key":
      "KzqstCtSBjJUmY4WBUzLhpe0CnW7DsIsdu/nzu8ukVHuOc7Ckzae/Ah3jdy3JXNG5aIk5QkMeMKTIHLr761YZw==",
  };
  const body = {
    chatbot_id: 2,
    user: user,
  };
  console.log(body);

  try {
    const response = await fetch(url, {
      method: "POST",
      headers: headers,
      body: JSON.stringify(body),
    });

    // if(!response.ok){
    //   throw new Error(`HTTP error! Status: ${response.status}`);
    // }

    const data = await response.json();
    console.log(data);
    return data;
  } catch (error) {
    console.error(error);
    throw error;
  }
}

module.exports.generateAnswerPolicyV4 = generateAnswerPolicyV4;
module.exports.clearAnswerPolicy = clearAnswerPolicy;
