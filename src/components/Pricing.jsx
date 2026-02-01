import React from 'react'

function Pricing() {
  return (
    <section className="pricing py-5" id="pricing">
      <div className="container">
        <h2>Pricing</h2>
        <div className="row mt-4">
          <div className="col-md-4 card p-3 m-2">Free</div>
          <div className="col-md-4 card p-3 m-2">Pro</div>
          <div className="col-md-4 card p-3 m-2">Enterprise</div>
        </div>
      </div>
    </section>
  );
}

export default Pricing