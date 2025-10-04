import React, { Component } from "react";

class MyComponent extends Component {
  constructor(props) {
    super(props);
    this.state = {
      timer: 0,
      title: "",
      message: "",
      confirmValue: null,
      result: null,
    };
  }

  addTimer = () => {
    this.setState({ timer: this.state.timer + 1 });
  };

  decTimer = () => {
    if (this.state.timer > 0) {
      this.setState({ timer: this.state.timer - 1 });
    }
  };

  handle = (event) => {
    this.setState({ title: event.target.value });
  };

  send = () => {
    this.setState({ message: this.state.title, title: "" });
  };

  // agreement = () => {
  //   const value = prompt("Введите число для умножения:");
  //   const parsedValue = parseInt(value);
  //   if (!isNaN(parsedValue)) {
  //     const result = this.state.timer * parsedValue;
  //     const message =  `Your answer:${result}`;
  //     alert(message);
  //     this.setState({ confirmValue: parsedValue, result: message });
  //   }
  // };

multiply = () => {
  const num = prompt("write the number")
  this.setState({timer: this.state.timer * num})
}

  render() {
    const { timer, title, message, result } = this.state;

    return (
      <div>
        <h1>MyComponent {timer}</h1>

        <button onClick={this.addTimer}>Add</button>
        <button onClick={this.decTimer}>Decrement</button>
        <button onClick={this.agreement}>Agreement</button>
        <button onClick={this.multiply}>multiply</button>

        <br /><br />

        <input
          type="text"
          value={title}
          onChange={this.handle}
          placeholder="write"
        />
        <button onClick={this.send}>Send</button>

        <h2>{message}</h2>

        {result && <h3>{result}</h3>}
      </div>
    );
  }
}

export default MyComponent;