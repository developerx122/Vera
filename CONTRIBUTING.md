# Contributing to VERA

Thank you for your interest in contributing to VERA! This document provides guidelines and instructions for contributing to the project.

## Table of Contents

- [Code of Conduct](#code-of-conduct)
- [Getting Started](#getting-started)
- [Development Setup](#development-setup)
- [How to Contribute](#how-to-contribute)
- [Coding Standards](#coding-standards)
- [Testing Guidelines](#testing-guidelines)
- [Pull Request Process](#pull-request-process)

## Code of Conduct

We are committed to providing a welcoming and inclusive environment. All contributors are expected to:

- Be respectful and considerate
- Welcome newcomers and help them get started
- Focus on constructive criticism
- Prioritize community and project health

## Getting Started

### Prerequisites

- Node.js v18 or higher
- npm or yarn package manager
- Git
- TypeScript knowledge
- Familiarity with Solana development (helpful but not required)

### Development Setup

1. **Fork the repository**

```bash
git clone https://github.com/your-username/vera-sdk.git
cd vera-sdk
```

2. **Install dependencies**

```bash
npm install
```

3. **Build the project**

```bash
npm run build
```

4. **Run tests**

```bash
npm test
```

5. **Start development mode**

```bash
npm run dev
```

## How to Contribute

### Reporting Bugs

Before submitting a bug report:

1. Check the existing issues to avoid duplicates
2. Collect relevant information (OS, Node.js version, error messages)
3. Create a minimal reproduction case

**Bug Report Template:**

```markdown
**Describe the bug**
A clear description of the bug

**To Reproduce**
Steps to reproduce the behavior

**Expected behavior**
What you expected to happen

**Environment**
- OS: [e.g., Ubuntu 22.04]
- Node.js version: [e.g., 18.16.0]
- VERA SDK version: [e.g., 1.0.0]

**Additional context**
Any other relevant information
```

### Suggesting Features

Feature suggestions are welcome! Please:

1. Check if the feature has already been suggested
2. Provide a clear use case
3. Explain the expected behavior
4. Consider the impact on existing functionality

**Feature Request Template:**

```markdown
**Feature Description**
Clear description of the proposed feature

**Use Case**
Why is this feature needed?

**Proposed Solution**
How should this feature work?

**Alternatives Considered**
Other approaches you've thought about

**Additional Context**
Any other relevant information
```

### Contributing Code

We welcome code contributions! Here's the process:

1. **Find or create an issue** describing the work
2. **Comment on the issue** to let others know you're working on it
3. **Fork and create a branch** for your work
4. **Make your changes** following our coding standards
5. **Write tests** for new functionality
6. **Update documentation** as needed
7. **Submit a pull request**

## Coding Standards

### TypeScript Style Guide

We follow strict TypeScript best practices:

```typescript
// ✅ Good: Clear interfaces and types
interface AgentConfig {
  network: Network;
  timeout?: number;
}

// ✅ Good: Descriptive function names
async function deploySecurityAgent(config: AgentConfig): Promise<Agent> {
  // Implementation
}

// ❌ Bad: Unclear types
function deploy(config: any): any {
  // Implementation
}
```

### Code Organization

- **One class per file** (except for closely related helpers)
- **Clear separation of concerns**
- **Modular, reusable code**
- **Dependency injection** for testability

### Naming Conventions

- **Classes**: PascalCase (`SecurityAgent`, `PatternDetector`)
- **Functions**: camelCase (`analyzeContract`, `detectPatterns`)
- **Constants**: UPPER_SNAKE_CASE (`MAX_RETRIES`, `DEFAULT_TIMEOUT`)
- **Interfaces**: PascalCase with descriptive names (`VERAConfig`, `AnalysisResult`)

### Documentation

All public APIs must be documented:

```typescript
/**
 * Analyze a smart contract for security vulnerabilities
 * 
 * @param config - Analysis configuration
 * @param config.contractAddress - Address of contract to analyze
 * @param config.depth - Analysis depth (basic, standard, comprehensive)
 * @returns Security analysis results with vulnerabilities and recommendations
 * 
 * @example
 * ```typescript
 * const results = await agent.analyze({
 *   contractAddress: '7xKX...aBcD',
 *   depth: 'comprehensive'
 * });
 * ```
 */
async analyze(config: SecurityAnalysisConfig): Promise<SecurityAnalysisResult> {
  // Implementation
}
```

## Testing Guidelines

### Test Structure

We use Jest for testing. All tests should:

- Be isolated and independent
- Have clear, descriptive names
- Cover both success and error cases
- Mock external dependencies

### Test Example

```typescript
describe('SecurityAgent', () => {
  let agent: SecurityAgent;
  let mockConnection: Connection;

  beforeEach(() => {
    mockConnection = createMockConnection();
    agent = new SecurityAgent({ connection: mockConnection });
  });

  describe('analyze', () => {
    it('should detect critical vulnerabilities', async () => {
      const config = {
        contractAddress: 'test-address',
        analysisDepth: 'comprehensive'
      };

      const results = await agent.analyze(config);

      expect(results.score).toBeLessThan(50);
      expect(results.vulnerabilities).toHaveLength(1);
      expect(results.vulnerabilities[0].severity).toBe('critical');
    });

    it('should throw error for invalid address', async () => {
      const config = {
        contractAddress: '',
        analysisDepth: 'basic'
      };

      await expect(agent.analyze(config)).rejects.toThrow();
    });
  });
});
```

### Coverage Requirements

- **Minimum coverage**: 80% for all new code
- **Critical paths**: 100% coverage required
- Run coverage reports: `npm run test:coverage`

## Pull Request Process

### Before Submitting

- [ ] Code follows style guidelines
- [ ] All tests pass
- [ ] New tests added for new functionality
- [ ] Documentation updated
- [ ] No console.log statements (use proper logging)
- [ ] No commented-out code
- [ ] Commit messages are clear and descriptive

### PR Title Format

Use conventional commit format:

```
<type>(<scope>): <description>

Examples:
feat(agents): add prediction agent
fix(security): resolve vulnerability detection bug
docs(api): update SecurityAgent documentation
test(optimizer): add gas optimization tests
```

Types: `feat`, `fix`, `docs`, `test`, `refactor`, `perf`, `chore`

### PR Description Template

```markdown
## Description
Brief description of changes

## Related Issue
Closes #123

## Type of Change
- [ ] Bug fix
- [ ] New feature
- [ ] Breaking change
- [ ] Documentation update

## Testing
How has this been tested?

## Checklist
- [ ] Tests pass locally
- [ ] Code follows style guidelines
- [ ] Documentation updated
- [ ] No breaking changes (or documented if necessary)
```

### Review Process

1. **Automated checks** must pass (tests, linting)
2. **Code review** by at least one maintainer
3. **Discussion** of any concerns or suggestions
4. **Approval** and merge by maintainer

## Development Workflow

### Branch Naming

- `feature/description` - New features
- `fix/description` - Bug fixes
- `docs/description` - Documentation changes
- `test/description` - Test additions/changes

### Commit Messages

Write clear, descriptive commit messages:

```bash
# Good
git commit -m "feat(security): add reentrancy detection"
git commit -m "fix(optimizer): handle edge case in gas calculation"

# Bad
git commit -m "update code"
git commit -m "fixes"
```

## Community

### Communication Channels

- **GitHub Issues**: Bug reports and feature requests
- **Discord**: Real-time discussion and support
- **Twitter**: Updates and announcements

### Getting Help

- Review existing documentation
- Search closed issues
- Ask in Discord #development channel
- Tag maintainers in GitHub issues

## Recognition

Contributors will be:

- Listed in CONTRIBUTORS.md
- Mentioned in release notes (for significant contributions)
- Eligible for contributor badges and recognition

Thank you for contributing to VERA! 🚀
