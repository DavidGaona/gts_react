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
      },
      "The count is",
        this.state.count,
      React.createElement("button", { onClick: this.handleIncrement }, "+"),
      React.createElement("button", { onClick: this.handleDecrement }, "-")
    );
  }
}

export default Counter;