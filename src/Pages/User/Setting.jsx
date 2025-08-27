import React from 'react';

const Breadcrumb = ({ title, subtitle }) => {
  return (
    <div className="breadcrumb-section breadcrumb-bg">
      <div className="container">
        <div className="row">
          <div className="col-lg-8 offset-lg-2 text-center">
            <div className="breadcrumb-text">
              <p>{subtitle}</p>
              <h1>{title}</h1>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const Setting = () => {
  return (
    <>
      <Breadcrumb title="User Settings" subtitle="Your Order" />
      <div className="container my-5 settings-container">
        <div className="row">
          <div className="col-md-12">
            <h2>User Settings Page</h2>
          </div>
        </div>
      </div>
    </>
  );
};

export default Setting;
