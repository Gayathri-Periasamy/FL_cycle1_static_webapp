class MyHeader extends HTMLElement {
  connectedCallback() {
    this.innerHTML = `
        <header>
            <header>
            <div class="container">
            <a href="./index.html">
            <img src="./media/MMFoods_logo2.png" width="100" height="100" class="d-inline-block align-text-top">
            </a>
            <br>
                <nav class="navbar navbar-expand-lg navbar-light bg-light">
                    <div class="container-fluid container-md">
                      <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNavAltMarkup" aria-controls="navbarNavAltMarkup" aria-expanded="false" aria-label="Toggle navigation">
                        <span class="navbar-toggler-icon"></span>
                      </button>

                      <div class="collapse navbar-collapse" id="navbarNavAltMarkup">
                        <div class="navbar-nav">
                          <a class="nav-link active" aria-current="page" href="./index.html">Home</a>
                          <a class="nav-link" href="./aboutus.html">About us</a>
                          <a class="nav-link" href="./products.html">Products</a>
                          <a class="nav-link" href="./contactus.html">Contact us</a>
                        </div>
                      </div>
                    </div>
                  </nav>
                </div>
        </header>
        `;
  }
}

customElements.define('my-header', MyHeader);

class MyFooter extends HTMLElement {
  connectedCallback() {
    this.innerHTML = `
        <footer>
        <hr>
        &copy; 2025 Copyright reserved<br>
        <small><a href="mailto:gayathrimadhubal@gmail.com">gayathrimadhubal@gmail.com</a></small>
        </footer>
        `;
  }
}

customElements.define('my-footer', MyFooter);
