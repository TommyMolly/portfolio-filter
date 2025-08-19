import React, { Component } from "react";
import Toolbar from "./Toolbar";
import ProjectList from "./ProjectList";

export default class Portfolio extends Component {
  constructor(props) {
    super(props);
    this.state = { selected: "All" };
  }

  handleSelectFilter = (filter) => {
    this.setState({ selected: filter });
  };

  render() {
    const { filters, projects } = this.props;
    const { selected } = this.state;

    const filteredProjects =
      selected === "All"
        ? projects
        : projects.filter((p) => p.category === selected);

    return (
      <div className="portfolio">
        <Toolbar
          filters={filters}
          selected={selected}
          onSelectFilter={this.handleSelectFilter}
        />
        <ProjectList projects={filteredProjects} />
      </div>
    );
  }
}
