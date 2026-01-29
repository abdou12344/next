const { createStore } = require("redux");
const { default: Reducer } = require("./Reducer");

const store=createStore(Reducer)
export default store