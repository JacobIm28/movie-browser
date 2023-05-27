import React, { FunctionComponent, ReactElement } from "react";
import "./Footer.scss";

const Footer: FunctionComponent = (): ReactElement => {
	return (
		<div className="footer__div">
			<p className="main-text__p">
				This website is solely for educational purposes. It is for CS
				348 as offered at the University of Waterloo for the Spring 2023
				term.
			</p>
		</div>
	);
};

export { Footer };
