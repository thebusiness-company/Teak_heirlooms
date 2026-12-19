import { useRef } from "react";
import PropTypes from "prop-types";
import { ScrollContext } from "./scroll-context";
 
const ScrollProvider = ({ children }) => {
  const storeRef = useRef(null);
  const feedbackRef = useRef(null);
  const termsRef = useRef(null);
  const sustainabilityRef = useRef(null);
  const aboutusRef = useRef(null);
  const newsRef = useRef(null);
  const contactRef = useRef(null);

  return (
    <ScrollContext.Provider
      value={{
        storeRef,
        feedbackRef,
        termsRef,
        sustainabilityRef,
        aboutusRef,
        newsRef,
        contactRef,
      }}
    >
      {children}
    </ScrollContext.Provider>
  );
};

ScrollProvider.propTypes = {
  children: PropTypes.node.isRequired,
};

 export default ScrollProvider;
 