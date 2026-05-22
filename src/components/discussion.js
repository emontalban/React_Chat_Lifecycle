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
      <div>
       <h1>{pageTitle}</h1>
       <p>{currenTime}</p>
      </div>
    );
  }
}