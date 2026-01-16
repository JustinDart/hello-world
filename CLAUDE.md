# CLAUDE.md - AI Assistant Guide for hello-world

**Last Updated:** 2026-01-16
**Repository:** JustinDart/hello-world
**Project Focus:** Algorithmic Trading System

---

## Table of Contents
1. [Project Overview](#project-overview)
2. [Current State](#current-state)
3. [Repository Structure](#repository-structure)
4. [Development Guidelines](#development-guidelines)
5. [Git Workflow](#git-workflow)
6. [Algorithmic Trading Best Practices](#algorithmic-trading-best-practices)
7. [AI Assistant Conventions](#ai-assistant-conventions)

---

## Project Overview

### Purpose
This repository is intended to be an algorithmic trading system being developed by someone new to programming with about a year of stock trading experience.

### Goals
- Build an automated trading algorithm
- Learn programming through practical application
- Apply trading knowledge to systematic strategies

### Technology Stack
**Status:** Not yet determined. Will be established based on requirements.

**Recommended Considerations:**
- **Python** - Most popular for algorithmic trading (libraries: pandas, numpy, backtrader, zipline)
- **JavaScript/TypeScript** - For web-based dashboards and real-time monitoring
- **SQL/PostgreSQL** - For market data storage and analysis
- **Docker** - For consistent development and deployment environments

---

## Current State

### Existing Files
```
hello-world/
├── .git/                          # Git version control
└── Algorithmic trading test       # Project description/introduction file
```

### Development Status
- ✅ Repository initialized
- ✅ Git workflow established
- ❌ No code implementation yet
- ❌ No dependency management
- ❌ No build/test framework
- ❌ No documentation structure

### Immediate Priorities
1. Establish project structure and technology stack
2. Create proper README.md
3. Add .gitignore for chosen technology
4. Set up development environment configuration
5. Define initial feature requirements

---

## Repository Structure

### Recommended Future Structure

```
hello-world/
├── .github/                       # GitHub Actions, PR templates
│   └── workflows/                 # CI/CD pipelines
├── data/                          # Market data (should be in .gitignore)
│   ├── historical/
│   └── live/
├── src/                           # Source code
│   ├── strategies/                # Trading strategy implementations
│   ├── backtesting/              # Backtesting framework
│   ├── data/                     # Data fetching and processing
│   ├── execution/                # Order execution logic
│   └── risk/                     # Risk management
├── tests/                         # Unit and integration tests
│   ├── unit/
│   └── integration/
├── notebooks/                     # Jupyter notebooks for analysis
├── config/                        # Configuration files
│   ├── strategies/
│   └── trading/
├── docs/                          # Documentation
├── scripts/                       # Utility scripts
├── .gitignore
├── README.md
├── CLAUDE.md                      # This file
├── LICENSE
└── requirements.txt               # Or package.json, Cargo.toml, etc.
```

---

## Development Guidelines

### Code Organization Principles

1. **Separation of Concerns**
   - Strategy logic separate from execution
   - Data handling separate from analysis
   - Risk management as independent module

2. **Configuration Over Hardcoding**
   - All trading parameters in config files
   - Environment-specific settings externalized
   - No API keys or secrets in code

3. **Testing Requirements**
   - Unit tests for all strategy logic
   - Backtesting before live deployment
   - Paper trading validation phase
   - Risk limits thoroughly tested

4. **Documentation Standards**
   - Every strategy must document its logic
   - API integrations must include error handling docs
   - Risk parameters must be clearly explained
   - Code comments for complex financial calculations

### Security & Safety

⚠️ **CRITICAL CONSIDERATIONS FOR TRADING SYSTEMS:**

1. **Never commit sensitive data:**
   - API keys, secrets, tokens
   - Account credentials
   - Real trading data with PII
   - Proprietary strategy details (if applicable)

2. **Risk Management:**
   - Implement position size limits
   - Add maximum drawdown protection
   - Include circuit breakers for unusual market conditions
   - Test all risk controls thoroughly

3. **Testing Hierarchy:**
   - Backtesting (historical data)
   - Paper trading (simulated real-time)
   - Live trading with minimal capital
   - Production deployment

4. **Version Control:**
   - Never deploy untested code
   - Tag releases before live trading
   - Maintain rollback capability

---

## Git Workflow

### Branch Structure

**Main Branches:**
- `main` - Production-ready code (live trading)
- `develop` - Development integration branch

**Feature Branches:**
- Pattern: `claude/description-xxxxx` (for AI assistant work)
- Pattern: `feature/description` (for manual development)
- Pattern: `fix/description` (for bug fixes)
- Pattern: `test/description` (for testing new approaches)

### Current Branch
Working on: `claude/add-claude-documentation-24NOs`

### Commit Conventions

Use conventional commits format:
```
<type>(<scope>): <description>

[optional body]
[optional footer]
```

**Types:**
- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation changes
- `test`: Adding or updating tests
- `refactor`: Code refactoring
- `perf`: Performance improvements
- `chore`: Maintenance tasks

**Examples:**
```
feat(strategy): add moving average crossover strategy
fix(execution): handle API rate limiting errors
docs(readme): add installation instructions
test(backtest): add unit tests for risk calculator
```

### Pull Request Process

1. Create feature branch from `develop`
2. Implement changes with tests
3. Update documentation
4. Create PR with description of changes
5. Ensure CI/CD passes
6. Request review if working with team
7. Merge to `develop` after approval

---

## Algorithmic Trading Best Practices

### Strategy Development

1. **Start Simple**
   - Begin with well-known strategies (MA crossover, RSI, etc.)
   - Validate understanding before complexity
   - Document assumptions and hypotheses

2. **Backtesting Fundamentals**
   - Use sufficient historical data (multiple market cycles)
   - Account for transaction costs and slippage
   - Avoid look-ahead bias
   - Consider survivorship bias
   - Test across different market conditions

3. **Risk Management**
   - Define maximum position sizes
   - Implement stop-loss mechanisms
   - Diversify across assets/strategies
   - Monitor correlation between positions
   - Set maximum daily/weekly drawdown limits

4. **Data Quality**
   - Validate data sources
   - Handle missing data appropriately
   - Account for corporate actions (splits, dividends)
   - Use quality data providers

### Common Pitfalls to Avoid

❌ **Overfitting:** Testing too many parameters on same dataset
❌ **Look-ahead bias:** Using future information in backtests
❌ **Ignoring costs:** Not accounting for commissions/slippage
❌ **Poor risk management:** No position limits or stop-losses
❌ **Insufficient testing:** Deploying without thorough validation
❌ **Emotional overrides:** Manually interfering with system

### Performance Metrics to Track

- **Returns:** Absolute and risk-adjusted (Sharpe, Sortino)
- **Drawdown:** Maximum and average drawdown periods
- **Win Rate:** Percentage of profitable trades
- **Risk/Reward:** Average win vs. average loss
- **Consistency:** Monthly/quarterly return distribution
- **Slippage:** Difference between expected and actual execution

---

## AI Assistant Conventions

### When Helping with This Repository

1. **Ask Before Major Decisions**
   - Technology stack selection
   - Architecture patterns
   - Third-party API integrations
   - Deployment strategies

2. **Always Consider**
   - Trading experience level (beginner programmer)
   - Educational value of implementation choices
   - Safety and risk management
   - Cost implications of tools/services

3. **Code Quality Standards**
   - Write clear, well-commented code
   - Prioritize readability over cleverness
   - Include error handling for all external calls
   - Add logging for debugging and monitoring
   - Write tests for all business logic

4. **Documentation Requirements**
   - Update README.md when adding features
   - Document API integrations thoroughly
   - Explain financial concepts in comments
   - Keep CLAUDE.md current with structure changes

5. **Security Mindset**
   - Never expose credentials
   - Validate all external data
   - Sanitize user inputs
   - Use environment variables for secrets
   - Review code for common vulnerabilities

### Task Checklist Template

When implementing new features, follow this checklist:

- [ ] Understand requirement and ask clarifying questions
- [ ] Design solution with user (especially for architecture decisions)
- [ ] Implement core functionality
- [ ] Add error handling and logging
- [ ] Write unit tests
- [ ] Update documentation
- [ ] Test with sample data
- [ ] Create commit with clear message
- [ ] Push to feature branch

### Communication Style

- Explain financial concepts clearly
- Provide learning resources when helpful
- Warn about risks and best practices
- Be patient with programming concepts
- Suggest improvements but don't overwhelm

---

## Quick Reference

### Essential Commands

```bash
# Development workflow
git checkout -b claude/feature-name-xxxxx
git add .
git commit -m "type(scope): description"
git push -u origin claude/feature-name-xxxxx

# Testing (when established)
npm test                    # or pytest, cargo test, etc.
npm run backtest           # run strategy backtests
npm run lint               # code quality checks

# Environment setup (when established)
# Will depend on chosen technology stack
```

### Important Files to Check

When making changes, consider impact on:
- Configuration files (when created)
- Test suites (when created)
- Documentation (README.md, docs/)
- CI/CD pipelines (when created)

### Resources for Algorithmic Trading

**Learning:**
- QuantConnect: Free backtesting platform and education
- Investopedia: Trading strategy explanations
- arXiv: Academic papers on quantitative finance

**Python Libraries:**
- `pandas`: Data manipulation
- `numpy`: Numerical computing
- `backtrader`/`zipline`: Backtesting frameworks
- `ccxt`: Cryptocurrency exchange integration
- `yfinance`: Yahoo Finance data
- `alpaca-trade-api`: Commission-free stock trading API

**Books:**
- "Algorithmic Trading" by Ernest P. Chan
- "Python for Finance" by Yves Hilpisch
- "Quantitative Trading" by Ernest P. Chan

---

## Version History

| Date | Version | Changes |
|------|---------|---------|
| 2026-01-16 | 1.0.0 | Initial CLAUDE.md creation |

---

## Notes

This is a living document. As the project evolves, update this file to reflect:
- New architectural decisions
- Technology stack changes
- Coding conventions adopted
- Testing strategies implemented
- Deployment procedures

**Remember:** This project is both a learning journey and a practical system. Balance educational value with production quality. Start simple, test thoroughly, and iterate carefully.
