import React from "react";

const AdminDashboard = () => {
  return (
    <div className="container mt-4">
      <div className="row">
        <div className="col-md-3 d-none d-md-block">
          {/* sidebar */}
          <div className="sticky-top" style={{ top: "80px" }}>
            <h5 className="mb-3">Admin</h5>
            {/* AdminSidebar imported dynamically to avoid circular import in earlier edits */}
            <div className="list-group">
              <a className="list-group-item list-group-item-action active" href="#">Dashboard</a>
              <a className="list-group-item list-group-item-action" href="#">Products</a>
              <a className="list-group-item list-group-item-action" href="#">Users</a>
              <a className="list-group-item list-group-item-action" href="#">Orders</a>
            </div>
          </div>
        </div>

        <div className="col-md-9">
          <div className="d-flex justify-content-between align-items-center mb-4">
            <h1 className="mb-0">Admin Dashboard</h1>
            <small className="muted-small">Overview</small>
          </div>

          <div className="row g-3 mb-3">
            <div className="col-md-4">
              <div className="card card-modern admin-stats">
                <div className="card-body">
                  <div>
                    <h5 className="mb-0">1,234</h5>
                    <div className="muted-small">Total Orders</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-md-4">
              <div className="card card-modern admin-stats">
                <div className="card-body">
                  <div>
                    <h5 className="mb-0">567</h5>
                    <div className="muted-small">Products</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-md-4">
              <div className="card card-modern admin-stats">
                <div className="card-body">
                  <div>
                    <h5 className="mb-0">89</h5>
                    <div className="muted-small">Active Users</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="card card-modern">
            <div className="card-body">
              <h5>Recent Orders</h5>
              <div className="table-responsive">
                <table className="table table-hover">
                  <thead>
                    <tr>
                      <th>#</th>
                      <th>Customer</th>
                      <th>Total</th>
                      <th>Status</th>
                      <th>Date</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>1001</td>
                      <td>John Doe</td>
                      <td>$120.00</td>
                      <td>Shipped</td>
                      <td>2026-07-08</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
