import React from 'react';
import PropTypes from 'prop-types';

const InformationLayout = ({ status }) => {
  return (
    <div className="status" style={{ fontSize: '24px', margin: '20px 0' }}>
      {status}
    </div>
  );
};

InformationLayout.propTypes = {
  status: PropTypes.string.isRequired
};

export default InformationLayout;