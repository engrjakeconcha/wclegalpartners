# WC Legal Partners website

JCIT Services developed this site for WC Legal Partners.

## Preview and update

Run `python3 -m http.server 4173 --directory site` from the repository root and open [the local preview](http://localhost:4173/). Update the copy in the individual HTML pages under `site/` and the styling in `site/styles.css`. Keep the linked JCIT Services credit visible in the footer.

Commit and push updates to `main`. In **Settings → Pages**, set **Source** to **GitHub Actions** for the initial setup. The deployment workflow publishes `site/` and lists the live URL on its run page under **Actions**. You can also run the workflow manually from `main`.

## GoDaddy and HTTPS

Verify ownership of `wclegalpartners.com` in GitHub, then set it under **Settings → Pages → Custom domain** before pointing the domain at Pages. The repository-root `CNAME` records the hostname. The GitHub Pages setting controls domain routing for an Actions deployment. [GitHub custom domain setup](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site)

In GoDaddy, open the domain's **DNS** tab and use **Add New Record**. Review any existing records for `@` and `www` before making changes. Leave mail and other unrelated records in place. [GoDaddy A records](https://www.godaddy.com/help/add-an-a-record-19238) · [GoDaddy CNAME records](https://www.godaddy.com/help/add-a-cname-record-19236)

| Type | Name | Value |
| --- | --- | --- |
| A | `@` | `185.199.108.153` |
| A | `@` | `185.199.109.153` |
| A | `@` | `185.199.110.153` |
| A | `@` | `185.199.111.153` |
| CNAME | `www` | `engrjakeconcha.github.io` |

Use GoDaddy's default TTL. After DNS verification and certificate issuance, enable **Enforce HTTPS** in GitHub Pages and confirm both hostnames reach the root domain over HTTPS. [GitHub HTTPS setup](https://docs.github.com/en/pages/getting-started-with-github-pages/securing-your-github-pages-site-with-https)
