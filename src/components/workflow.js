import React, { Component } from "react";

export default class Workflow extends Component {
  // First
  constructor() {
    super();
    this.state = {
        pageTitle: "Workflow"
    };
    console.log("constructor");
  }

  // Second
  static getDerivedStateFromProps() {
    console.log("getDerivedStateFromProps");
  }

  // Fourth
  componentDidMount() {
    console.log("componentDidMount");
  }

  // Fith (after update)
  shouldComponentUpdate() {
    console.log("shouldComponentUpdate");
    return true;
  }

  // Seventh (after update)
  getSnapshotBeforeUpdate() {
    console.log("getSnapshotBeforeUpdate");
    return true;
  }

  // Eighth (after update)
  componentDidUpdate() {
    console.log("componentDidUpdate");
  }

  // Last
  componentWillUnmount() {
    console.log("componentWillUnmount");
  }

  handleClick = () => {
    console.log("button clicked");
    this.setState({ pageTitle: "Workflow" });
  };

  handleKeyUp = e => {
    this.setState({ inputDetails: e.target.value });
  };

  // Third
  // Sixth (after update)
  render() {
    console.log("render");

    return (
      <section className="lifecycle-card lifecycle-card--workflow">
        <span className="lifecycle-step">Full cycle</span>
        <h2>{this.state.pageTitle}</h2>
        <p className="lifecycle-description">Use the controls to trigger state updates and follow the order in the console.</p>

        <div className="workflow-actions">
          <input type="text" placeholder="Type to update state" onKeyUp={e => this.handleKeyUp(e)} />
          <button onClick={this.handleClick}>Click Me</button>
        </div>

        <div className="console-note">Check the browser console to see constructor, render, update, and unmount logs.</div>
      </section>
    );
  }
}