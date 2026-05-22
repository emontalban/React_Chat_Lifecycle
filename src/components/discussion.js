import React, { Component } from 'react';

export default class Discussion extends Component {
    constructor(){
        super();

        this.state = {
            pageTitle: "Discussion",
            currenTime : String(new Date())
        }
    }
    componentDidMount(){
        this.liveTime = setInterval(() =>{
            console.log('New Chat message');
            this.setState({currenTime: String(new Date())})
        },1000);
    }

    componentWillUnmount(){
        clearInterval(this.liveTime);
    }
  render() {
    const {pageTitle, currenTime} = this.state;
    return (
      <section className="lifecycle-card lifecycle-card--discussion">
       <span className="lifecycle-step">Mount + update</span>
       <h2>{pageTitle}</h2>
       <p className="lifecycle-description">This component starts an interval in componentDidMount and clears it in componentWillUnmount.</p>
       <div className="time-panel">{currenTime}</div>
      </section>
    );
  }
}