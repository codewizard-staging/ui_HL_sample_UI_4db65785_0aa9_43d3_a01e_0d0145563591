import React from "react";
import { useRoutes } from "react-router-dom"
import {
LandingPage,
NotFound,
Appointments
} from "screens";

const ProjectRoutes = (props) => {
    let element = useRoutes([
        { path: "/HL_sample_UI/html", element: <LandingPage {...props} title="LandingPage" nolistbar={true} /> },
        { path: "*", element: <NotFound /> }, 

                                        { path: "/", element: <Appointments {...props} title="Table Layout" nolistbar={true} /> },

            { path: "/products1", element: <Appointments {...props} title="Table Layout" /> },
    ]);

  return element;
};

export default ProjectRoutes;