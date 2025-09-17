import './App.css';
import avatar1 from './assets/avatar-icon.avif';
import avatar2 from './assets/avatar2.png';
import avatar3 from './assets/avatar3.jpg';

function App() {
  return (
    <div className="app">{/* wrapper grid lives here */}
      {/* Sidebar */}
      <div className="sidebar">
        <h2><i className="fa-solid fa-chess-board" /> Dashboard</h2>

        <div className="sidebar-section">
          <a href="#"><i className="fas fa-home" /> <span>Home</span></a>
          <a href="#"><i className="fas fa-user" /> <span>Profile</span></a>
          <a href="#"><i className="fas fa-envelope" /> <span>Messages</span></a>
          <a href="#"><i className="fas fa-history" /> <span>History</span></a>
          <a href="#"><i className="fas fa-tasks" /> <span>Tasks</span></a>
          <a href="#"><i className="fas fa-users" /> <span>Communities</span></a>
        </div>

        <div className="sidebar-section">
          <a href="#"><i className="fas fa-cog" /> <span>Settings</span></a>
          <a href="#"><i className="fas fa-question-circle" /> <span>Support</span></a>
          <a href="#"><i className="fas fa-shield-alt" /> <span>Privacy</span></a>
        </div>
      </div>

      {/* Main */}
      <div className="main">
        {/* Topbar */}
        <div className="topbar">
          {/* Search Section */}
          <div className="search-section">
            <input type="text" placeholder="Search..." />
            <div className="search-user">
              <img src={avatar1} alt="user" />
              <p>Hello</p>
              <span>Morgan Oakley</span>
            </div>
          </div>

          {/* User Section */}
          <div className="user-section">
            <div className="user">
              <img src={avatar1} alt="user" />
              <span>Morgan Oakley</span>
            </div>
            <div className="buttons">
              <button className="new"><i className="fas fa-plus" /> New</button>
              <button className="upload"><i className="fas fa-upload" /> Upload</button>
              <button className="share"><i className="fas fa-share" /> Share</button>
            </div>
          </div>
        </div>

        {/* Content (scrolls) */}
        <div className="content">
          {/* Projects */}
          <div>
            <h2 className="section-title">Your Projects</h2>
            <div className="projects">
              <div className="card">
                <h3>Super Cool Project</h3>
                <p>Sed tempus ut lacus ut scelerisque. Suspendisse sollicitudin nibh erat, id facilisis felis accumsan nec.</p>
                <div className="icons">
                  <span><i className="far fa-star" /></span>
                  <span><i className="far fa-eye" /></span>
                  <span><i className="fas fa-share-nodes" /></span>
                </div>
              </div>
              <div className="card">
                <h3>Less Cool Project</h3>
                <p>Nullam condimentum ipsum ut lectus vehicula consectetur. Quisque sed dolor tincidunt, consectetur sapien et.</p>
                <div className="icons">
                  <span><i className="far fa-star" /></span>
                  <span><i className="far fa-eye" /></span>
                  <span><i className="fas fa-share-nodes" /></span>
                </div>
              </div>
              <div className="card">
                <h3>Impossible App</h3>
                <p>In hac habitasse platea dictumst. Vivamus dictum rutrum arcu, a placerat velit sagittis id.</p>
                <div className="icons">
                  <span><i className="far fa-star" /></span>
                  <span><i className="far fa-eye" /></span>
                  <span><i className="fas fa-share-nodes" /></span>
                </div>
              </div>
              <div className="card">
                <h3>Easy Peasy App</h3>
                <p>Etiam cursus eros ac efficitur fringilla. Vestibulum dignissim urna eget accumsan aliquam.</p>
                <div className="icons">
                  <span><i className="far fa-star" /></span>
                  <span><i className="far fa-eye" /></span>
                  <span><i className="fas fa-share-nodes" /></span>
                </div>
              </div>
              <div className="card">
                <h3>Ad Blocker</h3>
                <p>Quisque eget rutrum nisl. Nam augue justo, cursus vitae metus vel, pharetra hendrerit felis.</p>
                <div className="icons">
                  <span><i className="far fa-star" /></span>
                  <span><i className="far fa-eye" /></span>
                  <span><i className="fas fa-share-nodes" /></span>
                </div>
              </div>
              <div className="card">
                <h3>Money Maker</h3>
                <p>Praesent convallis libero quis congue elementum. Nunc et faucibus sapien. Integer ac quam in enim.</p>
                <div className="icons">
                  <span><i className="far fa-star" /></span>
                  <span><i className="far fa-eye" /></span>
                  <span><i className="fas fa-share-nodes" /></span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Sidebar */}
          <div className="rightbar">
            <h2 className="section-title">Announcements</h2>
            <div className="box top-box">
              <div className="announcement-item">
                <strong>Site Maintenance</strong>
                <p>Vestibulum condimentum tellus lacus, in accumsan elit maximus ac...</p>
              </div>
              <hr />
              <div className="announcement-item">
                <strong>Community Share Day</strong>
                <p>Nam vel lectus tincidunt, rutrum nulla eu, ornare libero...</p>
              </div>
              <hr />
              <div className="announcement-item">
                <strong>Updated Privacy Policy</strong>
                <p>Phasellus efficitur nisi eget elit consectetur, eget condimentum...</p>
              </div>
            </div>

            <h2 className="section-title">Trending</h2>
            <div className="box bottom-box">
              <p>
                <img src={avatar2} alt="Tegan" className="trending-user" />
                @tegan - World Peace Builder
              </p>
              <p>
                <img src={avatar3} alt="Morgan" className="trending-user" />
                @morgan - Super Cool Project
              </p>
              <p>
                <img src={avatar1} alt="Kendall" className="trending-user" />
                @kendall - Life Changing App
              </p>
              <p>
                <img src={avatar3} alt="Alex" className="trending-user" />
                @alex - No Traffic Maker
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
