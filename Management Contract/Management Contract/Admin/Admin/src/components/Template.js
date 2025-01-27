import React, { useEffect, useState } from 'react';
import { connect } from "react-redux";
import * as actions from "../actions/template.js";
import { Grid, Paper, withStyles, ListItem, ListItemText } from "@material-ui/core";
import TemplateFrom from "./TemplateFrom.js";
const styles = theme => ({
    paper: {
        margin: theme.spacing(3),
        padding: theme.spacing(2)
    }
})

const Template = ({classes, ...props}) => {
    //const {classes, ...props}=props
    //const [x, setX] = useState(0)
    // setX(5)
    useEffect(() => {
        props.fetechAllTemplate()
    }, [])//Didmount

    return (
        <Grid container>
          
        </Grid>
    );
}
const mapStateToProps = state => ({
    TemplateList: state.Template.list
})
const mapActionToProps = {
    fetechAllTemplate: actions.fetchAll
}

export default connect(mapStateToProps, mapActionToProps)(Template);