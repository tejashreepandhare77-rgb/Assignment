//HTML and CSS - Design One Webpage - Header, Menubar, Sidebar, Main, Footer - Header - left logo and right - 2-3 social link - Menubar - home, about, services, contact - Sidebar (Custom Data) - Content - Three boxes (Title, Image, Description) - Footer - sample text


import React from "react";
const App = () => {
  // Inline CSS styles
  const styles = {
    body: {
      fontFamily: "Arial, sans-serif",
      margin: 0,
      padding: 0,
    },
    header: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      backgroundColor: "#333",
      color: "#fff",
      padding: "10px 20px",
    },
    logo: {
      margin: 0,
    },
    socialLinks: {
      display: "flex",
      gap: "15px",
    },
    socialLink: {
      color: "#fff",
      textDecoration: "none",
    },
    menubar: {
      backgroundColor: "#444",
    },
    menubarUl: {
      listStyle: "none",
      margin: 0,
      padding: 0,
      display: "flex",
    },
    menubarLi: {},
    menubarA: {
      display: "block",
      padding: "10px 20px",
      color: "#fff",
      textDecoration: "none",
    },
    menubarAhover: {
      backgroundColor: "#555",
    },
    container: {
      display: "flex",
      padding: "20px",
      gap: "20px",
      flexWrap: "wrap",
    },
    sidebar: {
      flex: "1",
      backgroundColor: "#f4f4f4",
      padding: "15px",
      minWidth: "200px",
    },
    content: {
      flex: "3",
      display: "flex",
      gap: "20px",
      flexWrap: "wrap",
    },
    box: {
      backgroundColor: "#e3e3e3",
      padding: "15px",
      flex: "1 1 calc(33% - 20px)",
      boxSizing: "border-box",
      textAlign: "center",
      minWidth: "200px",
    },
    boxImg: {
      maxWidth: "100%",
      height: "auto",
    },
    footer: {
      backgroundColor: "#333",
      color: "#fff",
      textAlign: "center",
      padding: "15px",
      marginTop: "20px",
    },
  };

  return (
    <div style={styles.body}>
      {/* Header */}
      <header style={styles.header}>
        <div style={styles.logo}>
          <h1>MyLogo</h1>
        </div>
        <div style={styles.socialLinks}>
          <a href="#" style={styles.socialLink}>Facebook</a>
          <a href="#" style={styles.socialLink}>Twitter</a>
          <a href="#" style={styles.socialLink}>Instagram</a>
        </div>
      </header>

      {/* Menubar */}
      <nav style={styles.menubar}>
        <ul style={styles.menubarUl}>
          <li><a href="#" style={styles.menubarA}>Home</a></li>
          <li><a href="#" style={styles.menubarA}>About</a></li>
          <li><a href="#" style={styles.menubarA}>Services</a></li>
          <li><a href="#" style={styles.menubarA}>Contact</a></li>
        </ul>
      </nav>

      {/* Main Container */}
      <div style={styles.container}>
        {/* Sidebar */}
        <aside style={styles.sidebar}>
          <h3>Custom Data</h3>
          <ul>
            <li>Item One</li>
            <li>Item Two</li>
            <li>Item Three</li>
            <li>Item Four</li>
          </ul>
        </aside>

        {/* Main Content */}
        <main style={styles.content}>
          <div style={styles.box}>
            <h2>Title 1</h2>
            <img
              src="https://th.bing.com/th/id/R.4ff77a34217577482542845fdce43fe2?rik=mXZhBfc8ActHUg&riu=http%3a%2f%2fwallpapercave.com%2fwp%2f1je3kLm.jpg&ehk=vzeMok1QeKi6%2f4%2fhPY0yub%2bxMkBiWDF1839NjWslLoA%3d&risl=&pid=ImgRaw&r=0"
              alt="Image 1"
              style={styles.boxImg}
            />
            <p>This is a description for box 1.</p>
          </div>
          <div style={styles.box}>
            <h2>Title 2</h2>
            <img
              src="https://www.pixelstalk.net/wp-content/uploads/2016/04/Beautiful-Rose-Flower-Wallpaper-HD-Free.jpg"
              alt="Image 2"
              style={styles.boxImg}
            />
            <p>This is a description for box 2.</p>
          </div>
          <div style={styles.box}>
            <h2>Title 3</h2>
            <img
              src="https://tse4.mm.bing.net/th/id/OIP.iISweu7GaH-drb29sIPyQwHaE9?cb=ucfimg2&ucfimg=1&rs=1&pid=ImgDetMain&o=7&rm=3"
              alt="Image 3"
              style={styles.boxImg}
            />
            <p>This is a description for box 3.</p>
          </div>
        </main>
      </div>

      {/* Footer */}
      <footer style={styles.footer}>
        <p>Sample Footer Text &copy; 2025</p>
      </footer>
    </div>
  );
};

export default App;
