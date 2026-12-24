# LeetHub V2 — Custom GitHub Destination Folder

> An open-source contribution focused on allowing users to configure exactly where their LeetCode submissions are stored inside a connected GitHub repository.

## Project Overview

| Field                | Details                                                                   |
| -------------------- | ------------------------------------------------------------------------- |
| Project              | LeetHub V2                                                                |
| Repository           | [LeetHub V2](https://github.com/arunbhardwaj/LeetHub-2.0)                 |
| My Fork              | [Yashthakare65/LeetHub-2.0](https://github.com/Yashthakare65/LeetHub-2.0) |
| Contribution Type    | New Feature + Bug Fixes                                                   |
| Primary Technologies | JavaScript, HTML, CSS                                                     |
| Platform             | Chrome Extension                                                          |
| Feature Branch       | `feature/custom-destination-folder`                                       |
| Backup Branch        | `backup/custom-destination-folder-2026-12-24`                             |
| Status               | Implementation completed; pull request submitted for upstream review      |

---

## 1. Problem Statement

LeetHub is a browser extension that automatically syncs solved LeetCode problems to a connected GitHub repository.

However, the existing workflow had a limitation: users had little control over the destination structure used for their submissions.

For example, a user might want to organize their solutions like this:

```text
My-LeetCode-Repository/
│
├── Java/
│   └── DSA/
│       └── LeetCode/
│           ├── 0001-two-sum/
│           ├── 0002-add-two-numbers/
│           └── 0013-roman-to-integer/
│
├── README.md
└── stats.json
```

The existing workflow did not provide the desired flexibility to configure a custom destination folder inside an existing GitHub repository.

This created an organizational problem for developers who wanted to maintain their coding solutions in a structured repository alongside other projects or learning materials.

### What we wanted to achieve

Implement a feature that allows users to:

1. Connect an existing GitHub repository.
2. Select a destination branch.
3. Specify a custom destination folder.
4. Automatically upload future LeetCode submissions into that folder.
5. Preserve existing problem directories.
6. Keep repository-level files such as README and submission statistics at the repository root.

---

## 2. Initial Repository Investigation

Before implementing anything, the first task was understanding how the existing extension worked.

The upstream repository was forked:

- Original repository: `arunbhardwaj/LeetHub-2.0`
- Personal fork: `Yashthakare65/LeetHub-2.0`

The project primarily uses HTML, CSS, and JavaScript.

### Repository areas investigated

- `manifest-chrome.json` — Chrome extension configuration.
- `popup.html` — Extension popup interface.
- Content scripts — Interaction with the LeetCode website.
- `background.js` — Background extension functionality.
- Welcome/setup interface and related JavaScript.
- GitHub API integration and submission synchronization logic.

### Investigation objectives

- Understand how users connect GitHub repositories.
- Identify where repository selection is handled.
- Understand how the extension stores configuration.
- Trace the submission upload process.
- Identify how repository paths are constructed.
- Understand how README and statistics are maintained.

The objective was to extend the existing architecture instead of creating an independent implementation.

---

## 3. Feature Design

The custom destination feature was designed to support flexible repository configuration.

### Expected user workflow

1. Open the LeetHub extension.
2. Connect a GitHub account.
3. Select or link a repository.
4. Configure the destination branch.
5. Enter a custom destination folder.
6. Save the configuration.
7. Solve a LeetCode problem.
8. Let the extension automatically upload the submission into the configured folder.

### Example configuration

```text
Repository: leethub-custom-folder-test

Branch: main

Destination folder:
Java/DSA/LeetCode
```

### Expected repository structure

```text
leethub-custom-folder-test/
│
├── Java/
│   └── DSA/
│       └── LeetCode/
│           ├── 0001-two-sum/
│           │   ├── solution.java
│           │   └── README.md
│           │
│           ├── 0002-add-two-numbers/
│           │   ├── solution.java
│           │   └── README.md
│           │
│           └── 0013-roman-to-integer/
│               ├── solution.java
│               └── README.md
│
├── README.md
└── stats.json
```

The important design decision was that the custom folder should affect individual problem submission directories, not the repository-level README or statistics files.

---

## 4. Implementation

The feature involved changes across the extension's configuration, setup interface, and submission synchronization workflow.

### 4.1 Custom repository configuration

Implemented support for configuring:

- GitHub repository.
- Destination branch.
- Custom destination folder.

The configuration needed to remain compatible with the existing repository-linking workflow.

### 4.2 Repository selection

The extension supports the existing repository selection workflow while allowing the user to configure the custom destination.

The implementation also considered the relationship between manual repository URL input and repository dropdown selection.

### 4.3 Custom folder path

Added support for custom folder paths, including nested directories.

Example:

```text
Java/DSA/LeetCode
```

The configured destination is incorporated into the path used for uploading problem submissions.

### 4.4 Preserve existing repository structure

The implementation was designed to avoid overwriting or disrupting existing problem directories.

New submissions should be added to the configured destination while existing submissions remain intact.

### 4.5 Repository-level README and statistics

A significant part of the implementation involved keeping repository-level metadata separate from the custom submission folder.

The following files should remain at the repository root:

```text
README.md
stats.json
```

This required careful handling of GitHub API paths and file SHA values.

---

## 5. Debugging and Bug Fixes

Implementing the feature was only one part of the work. Several issues appeared during integration testing.

### 5.1 README creation and 404 handling

**Problem:**

When the extension attempted to retrieve a README that did not yet exist, GitHub returned a 404 response.

The previous handling could throw an error even when creating the README was the intended next operation.

**Solution:**

Updated the handling so that a missing README results in default README content being used, allowing the creation process to continue instead of failing immediately.

### 5.2 Asynchronous statistics updates

**Problem:**

The statistics update process involved asynchronous storage operations.

Not awaiting the storage update could lead to inconsistent sequencing.

**Solution:**

Updated `incrementStats()` to await the storage operation.

### 5.3 Incorrect SHA handling

**Problem:**

GitHub's Contents API requires the correct SHA when updating an existing file.

The README and statistics files have separate SHA values. Using the wrong file's SHA can cause update conflicts.

**Solution:**

Updated `setPersistentStats()` to use the SHA associated with the statistics file rather than the README SHA.

### 5.4 Synchronization order

**Problem:**

Statistics updates and persistent GitHub synchronization needed to happen in the correct sequence.

**Solution:**

Updated the submission flow to await the statistics increment before proceeding with persistent synchronization:

```javascript
incrementStats(...).then(setPersistentStats)
```

The loader was updated to await this sequence.

### 5.5 GitHub API conflicts

**Problem:**

GitHub API updates can fail with a conflict when the remote file changes between reading and updating it.

**Solution and validation:**

The integration testing included conflict scenarios and successful retries, helping verify that synchronization could recover from these situations.

---

## 6. Testing and Validation

Testing was performed at multiple levels.

### 6.1 Automated tests

The project test suite was executed.

| Test Result         | Count |
| ------------------- | ----: |
| Test specifications |    11 |
| Failures            |     0 |

### 6.2 Build verification

Executed:

```bash
npm run build
```

**Result:** Build completed successfully.

The build produced two existing webpack performance warnings concerning the vendor bundle size and performance recommendations. These did not prevent the build from succeeding.

### 6.3 Integration testing

A dedicated test repository was used:

`Yashthakare65/leethub-custom-folder-test`

Configuration:

```text
Repository: Yashthakare65/leethub-custom-folder-test
Branch: main
Destination: Java/DSA/LeetCode
```

A LeetCode submission was successfully synchronized.

Example generated directory:

```text
Java/DSA/LeetCode/
└── 0013-roman-to-integer/
    ├── solution.java
    └── README.md
```

Additional verification included:

- New submissions being stored in the configured folder.
- Repository-level README remaining at the root.
- Statistics remaining at the root.
- Existing problem folders being preserved.
- Successful synchronization during tested conflict-retry scenarios.

---

## 7. Git and Open-Source Workflow

This contribution also provided practical experience with working on an existing open-source project.

### Repository setup

Forked the upstream repository and worked locally using a separate feature branch.

### Branches

```text
feature/custom-destination-folder
backup/custom-destination-folder-2026-12-24
```

### Important commits

| Commit    | Description                                              |
| --------- | -------------------------------------------------------- |
| `193655e` | feat: add configurable GitHub destination folder         |
| `5678052` | fix: improve submission stats and README synchronization |

The backup branch was pushed to the personal fork to preserve a working implementation.

### Important Git operations used during development

```bash
git status
git branch -a
git remote -v
git log --oneline
git log --graph --oneline --all
git diff
git diff --stat
git diff origin/main...HEAD
git show HEAD
```

These commands helped inspect repository state, understand commit history, compare changes, and review the implementation.

### Pull Request

<badge>Open — Awaiting review</badge>

- **PR:** [#349 — Add configurable GitHub destination folder for LeetCode submissions](https://github.com/arunbhardwaj/LeetHub-2.0/pull/349)
- **Target repository:** `arunbhardwaj/LeetHub-2.0`
- **Target branch:** `main`
- **Source repository:** `Yashthakare65/LeetHub-2.0`
- **Source branch:** `feature/custom-destination-folder`
- **Commits:** 3
- **Files changed:** 6
- **Changes:** 483 additions, 145 deletions
- **Status:** Open, not yet merged.

The pull request proposes integrating the configurable GitHub destination folder feature into the original LeetHub V2 project.

---

## 8. Technology and Engineering Concepts Practised

### Technologies

- JavaScript
- HTML
- CSS
- Chrome Extension APIs
- Git and GitHub
- GitHub REST API

### Engineering concepts

- Understanding an existing codebase.
- Feature extension in an established project.
- Repository configuration management.
- File and directory path construction.
- Asynchronous JavaScript.
- Promise handling.
- Error handling.
- API integration.
- GitHub Contents API operations.
- SHA-based file updates.
- Conflict handling.
- Automated testing.
- Build verification.
- Integration testing.
- Git branching and commits.
- Open-source contribution workflow.

---

## 9. Challenges and Lessons Learned

This contribution helped develop a more realistic understanding of software engineering.

### Lesson 1 — Understand before modifying

Before adding a feature, it is important to understand the existing architecture and trace how the current functionality works.

### Lesson 2 — Feature implementation is not enough

A feature must work with existing functionality without introducing regressions.

### Lesson 3 — APIs require careful state management

When working with GitHub's Contents API, file paths, SHA values, and update sequencing are important.

### Lesson 4 — Asynchronous operations must be controlled

Not awaiting an asynchronous operation can cause synchronization problems that are difficult to reproduce.

### Lesson 5 — Test the actual workflow

A successful build does not guarantee that the feature works in a real browser extension.

Integration testing with an actual GitHub repository was essential.

### Lesson 6 — Preserve the original project architecture

Open-source contributions should integrate with existing design decisions rather than unnecessarily replacing established functionality.

### Lesson 7 — Backups and Git history matter

Maintaining a backup branch and meaningful commits provides a safer development workflow.

---

## 10. Future Improvements

Potential areas for future refinement include:

- Additional validation of user-entered destination paths.
- More comprehensive automated tests for custom folder configurations.
- Better handling of simultaneous repository updates.
- Additional integration tests for branch and folder combinations.
- Improving user feedback for GitHub API failures.
- Reviewing the feature against upstream maintainer feedback.

These are potential improvements, not claims that they are already implemented.

---

## 11. Final Outcome

This project provided hands-on experience contributing a feature to an existing open-source browser extension.

The main outcome was an implementation that supports configurable destination folders for LeetCode submissions, alongside improvements to README and statistics synchronization.

It also provided practical experience in:

- Reading and understanding unfamiliar codebases.
- Designing features around existing architecture.
- Working with GitHub APIs.
- Debugging asynchronous operations.
- Testing real-world workflows.
- Managing Git branches and commits.
- Preparing an open-source pull request.

**The most important achievement:** Moving beyond building personal projects and learning how to understand, modify, test, and contribute to software maintained by other developers.

---

## 12. Project References

- [Original LeetHub V2 Repository](https://github.com/arunbhardwaj/LeetHub-2.0)
- [My LeetHub V2 Fork](https://github.com/Yashthakare65/LeetHub-2.0)
- [Git Documentation](https://git-scm.com/doc)
- [GitHub REST API Documentation](https://docs.github.com/en/rest)

---

_Part of my Software Engineering Journey — learning software engineering through real-world development and open-source contributions._
