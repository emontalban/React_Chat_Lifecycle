import React, { Component } from 'react';
import { NavLink } from 'react-router-dom';

export default function () { 
    return (
      <nav className="navigation">
        <NavLink exact to = "/" activeClassName="navigation__link--active">Discussion</NavLink>
        <NavLink exact to = "/rules" activeClassName="navigation__link--active">Rules</NavLink>
        <NavLink exact to = "/workflow" activeClassName="navigation__link--active">Workflow</NavLink>
      </nav>
    ); 
}