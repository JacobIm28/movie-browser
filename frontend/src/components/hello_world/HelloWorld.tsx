import React, { FunctionComponent, ReactElement, useEffect, useState } from "react";
import { axiosInstance } from "../../services/AxiosService";

export const HelloWorld: FunctionComponent = (): ReactElement => {
    const [displayText, setDisplayText] = useState<string>("Hello World");

    useEffect((): void => {
        axiosInstance.get("/movies").then((response) => {
            setDisplayText(JSON.stringify(response.data))
        })
        .catch((error) => {
            console.log(error)
        });
    }, [])
    

    return <>{displayText}</>;
}
