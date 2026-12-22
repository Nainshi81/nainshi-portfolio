/* Technology icon cards */

$("ic").innerHTML =
  "PHP:php-plain,JavaScript:javascript-plain,Java:java-plain,Python:python-plain,HTML:html5-plain,CSS:css3-plain,WordPress:wordpress-plain,WooCommerce:woocommerce-plain,MySQL:mysql-original,Git:git-plain,Docker:docker-plain,VS Code:vscode-plain"
    .split(",")
    .map((s) => {
      const [n, c] = s.split(":");
      return `<div class="card"><i class="devicon-${c}" aria-hidden="true"></i>${n}</div>`;
    })
    .join("");
