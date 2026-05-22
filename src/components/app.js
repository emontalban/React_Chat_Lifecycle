import React, { Component } from 'react';
import PageContent from './page-content';
import Navigation from './navigation';


export default class App extends Component {
  render() {
    return (
      <div className='app'>
        <header className="app-header">
          <p className="app-kicker">React lifecycle demo</p>
          <h1>Component Lifecycle</h1>
        </header>
     <Navigation/>
     <PageContent/>
      </div>
    );
  }
}