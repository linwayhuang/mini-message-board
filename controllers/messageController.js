const { messages } = require("../db");

// Show message list
exports.getIndex = (req, res) => {
  res.render("index", { messages });
};

// Show form page
exports.getNewMessageForm = (req, res) => {
  res.render("new");
};

// Handle new message submission
exports.postNewMessage = (req, res) => {
  const { messageText, messageUser } = req.body;

  messages.push({
    text: messageText,
    user: messageUser,
    added: new Date()
  });

  res.redirect("/");
};
