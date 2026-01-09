import React from 'react';

class Counter extends React.Component {
  state = { count: 0 };

  constructor(props) {
    super(props);
    this.state = { count: props.initialValue };
  }

  handleIncrement = () => {
    this.setState({ count: this.state.count + 1 });
  };

  handleDecrement = () => {
    this.setState({ count: this.state.count - 1 });
  };

  render() {
    return React.createElement(
      "div",
      {
        id: "counter",
        className: "flex items-center justify-center text-theme-white"
      },
      "The count is ",
        this.state.count,
      React.createElement("button", {
        onClick: this.handleIncrement,
        className: "bg-theme-red ml-2 p-4 rounded-lg"
      }, "+"),
      React.createElement("button", {
        onClick: this.handleDecrement,
        className: "bg-theme-red ml-2 p-4 rounded-lg"
      }, "-")
    );
  }
}

export default Counter;
