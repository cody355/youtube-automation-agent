# Ownership checklist

Goal: be able to prove you own the app, and list anything you cannot prove.

Status key: **done**, **todo**, **needs lawyer**, **not needed**.

## 1. Who wrote what

- [ ] Sort every file into: written by you, written by AI, copied from open source, or written by a freelancer.
- [ ] Keep the sorting in the design log (`design-log.md`). Git history (`git log`) shows who committed what.
- [ ] Note any AI-written file that you changed a lot. Those changes are the ones you can most easily claim.

## 2. Open-source code

- [ ] Run `npm run ownership:licenses`. It lists every package and its license.
- [ ] Any row marked **FLAG** (strong copyleft such as GPL or AGPL) needs a decision before you ship. Those licenses can require you to share your own code.
- [ ] Any row marked **REVIEW** needs a read. Unknown or missing licenses count here.

## 3. AI tool terms

- [ ] Read the terms of each AI tool you used (Claude, and any others). Note who owns outputs.
- [ ] Copyright note: in the US, code an AI writes on its own may not be copyrightable. Code you shape, edit, or choose is more likely to be. Talk to a lawyer about your case. **needs lawyer**

## 4. Accounts and assets

- [ ] Domain, hosting, and app store accounts are in your name. Do this yourself in each service. **todo**
- [ ] Reserve your handles and domain only once the name is final. **todo**
- [ ] Keep a copy of the passwords in a password manager, not in the repo. **todo**

## 5. Freelancers

- [ ] Write a contract that assigns each freelancer's code to you. Have a lawyer check it. **needs lawyer**
- [ ] Get every freelancer to sign before they start. **todo**

## 6. Copyright registration

- [ ] Decide which parts you want to register. Registration is filed by you with the US Copyright Office, outside this repo. **todo**

## 7. Backup and export

Make a full copy of the code and its history, so no platform can lock you out:

```bash
git bundle create ~/app-backup.bundle --all
```

- [ ] Store the bundle somewhere safe (not in the repo). **todo**
- [ ] Test it: `git clone ~/app-backup.bundle test-restore`. **todo**

## Not done by code

The steps marked **todo** or **needs lawyer** are steps you take outside this repo. This checklist does not give legal advice.
