// sharedState.ts
class SharedState {
    constructor() {
      this.sendFlag = true;
      this.prevId = "";
      this.chatId = "";
    }
  
    static getInstance() {
      if (!SharedState.instance) {
        SharedState.instance = new SharedState();
      }
      return SharedState.instance;
    }

    getChatId() {
      return this.chatId;
    }

    setChatId(value) {
      this.chatId = value; 
    }
  
    getSendFlag() {
      return this.sendFlag;
    }
  
    setSendFlag (value) {
      this.sendFlag = value;
    }
  
    getPrevId() {
      return this.prevId;
    }
  
    setPrevId(value) {
      this.prevId = value;
    }
  }

  module.exports.SharedState = SharedState;