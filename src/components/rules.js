import React, { Component } from 'react';

export default class Rules extends Component {
  render() {
    return (
       <section className="lifecycle-card">
        <span className="lifecycle-step">Reference</span>
        <h2>Rules</h2>
        <ul className="rules-list">
          <li>Open the browser console before changing routes.</li>
          <li>Watch when each lifecycle method runs.</li>
          <li>Move between pages to trigger mounting and unmounting.</li>
          <li>Type or click inside Workflow to trigger updates.</li>
        </ul>
      </section>
    );
  }
}