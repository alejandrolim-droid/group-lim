# Build artifacts

This workspace contains a small demo and a minified build artifact.

- Source: `hello.js`
- Demo page: `index.html`
- Minified build: `dist/hello.min.js`

How to push these changes from another account (options):

1) From the other account: clone the target repo, copy these files into the repo, commit and push a branch.

Example commands (run inside the target repo after copying files):

```powershell
git checkout -b build-dist
git add index.html dist/hello.min.js
git commit -m "Add demo and minified build"
git push origin build-dist
```

2) Or apply the patch file included here (`build-dist.patch`) in the other environment:

```powershell
git apply ../build-dist.patch
git add .
git commit -m "Add build artifacts"
git push origin build-dist
```

If you want, I can generate a patch file here ready for transfer; tell me and I'll create `build-dist.patch`.
