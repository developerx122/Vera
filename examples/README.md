# VERA SDK Examples

This directory contains examples demonstrating how to use the VERA SDK.

## Security Analysis Example

```typescript
import { VERA, SecurityAgent } from '@vera-ai/sdk';

async function runSecurityAnalysis() {
  // Initialize VERA
  const vera = new VERA({
    network: 'mainnet-beta',
    apiKey: process.env.VERA_API_KEY
  });

  try {
    // Deploy security agent
    const securityAgent = await vera.deployAgent(SecurityAgent, {
      contractAddress: 'YourContractAddressHere',
      analysisDepth: 'comprehensive'
    });

    // Run security analysis
    const results = await securityAgent.analyze();

    // Display results
    console.log('=== Security Analysis Results ===');
    console.log(`Security Score: ${results.score}/100`);
    console.log(`Risk Level: ${results.riskLevel}`);
    console.log(`\nVulnerabilities Found: ${results.vulnerabilities.length}`);

    results.vulnerabilities.forEach((vuln, index) => {
      console.log(`\n${index + 1}. ${vuln.type} (${vuln.severity})`);
      console.log(`   ${vuln.description}`);
      console.log(`   Remediation: ${vuln.remediation}`);
    });

    console.log(`\nRecommendations: ${results.recommendations.length}`);
    results.recommendations.forEach((rec, index) => {
      console.log(`\n${index + 1}. ${rec.title}`);
      console.log(`   ${rec.description}`);
    });

  } finally {
    // Clean up
    await vera.terminateAllAgents();
  }
}

runSecurityAnalysis().catch(console.error);
```

## Code Optimization Example

```typescript
import { VERA, OptimizerAgent } from '@vera-ai/sdk';
import * as fs from 'fs';

async function optimizeSmartContract() {
  const vera = new VERA({ network: 'devnet' });

  try {
    // Read contract source
    const sourceCode = fs.readFileSync('./contract.rs', 'utf-8');

    // Deploy optimizer agent
    const optimizer = await vera.deployAgent(OptimizerAgent);

    // Optimize the contract
    const result = await optimizer.optimizeContract({
      sourceCode,
      language: 'rust',
      optimizationGoals: ['gas', 'performance', 'security'],
      constraints: {
        preserveReadability: true,
        maintainCompatibility: true
      }
    });

    // Display results
    console.log('=== Optimization Results ===');
    console.log(`Gas Savings: ${result.gasSavings} units`);
    console.log(`Performance Gain: ${result.performanceGain.toFixed(2)}%`);
    console.log(`\nImprovements Made: ${result.improvements.length}`);

    result.improvements.forEach((imp, index) => {
      console.log(`\n${index + 1}. ${imp.type}`);
      console.log(`   ${imp.description}`);
      console.log(`   Impact: ${imp.impact}`);
    });

    // Save optimized code
    fs.writeFileSync('./contract.optimized.rs', result.code);
    console.log('\nOptimized code saved to contract.optimized.rs');

  } finally {
    await vera.terminateAllAgents();
  }
}

optimizeSmartContract().catch(console.error);
```

## Pattern Monitoring Example

```typescript
import { VERA, AnalysisAgent } from '@vera-ai/sdk';

async function monitorBlockchainPatterns() {
  const vera = new VERA({ network: 'mainnet-beta' });

  try {
    // Deploy analysis agent
    const analyst = await vera.deployAgent(AnalysisAgent);

    console.log('Starting real-time pattern monitoring...');
    console.log('Press Ctrl+C to stop\n');

    // Start monitoring
    await analyst.monitorPatterns({
      scope: 'network',
      patterns: [
        'flash-loans',
        'mev',
        'sandwich-attack',
        'unusual-volume',
        'wash-trading'
      ],
      threshold: 0.85,
      onDetection: (pattern) => {
        console.log(`\n[${new Date().toISOString()}]`);
        console.log(`Pattern Detected: ${pattern.type}`);
        console.log(`Confidence: ${(pattern.confidence * 100).toFixed(2)}%`);
        console.log(`Severity: ${pattern.severity}`);
        console.log(`Description: ${pattern.description}`);
        
        if (pattern.relatedTransactions.length > 0) {
          console.log(`Related Transactions: ${pattern.relatedTransactions.join(', ')}`);
        }
        console.log('---');
      }
    });

    // Keep process running
    process.on('SIGINT', async () => {
      console.log('\nStopping monitoring...');
      analyst.stopMonitoring();
      await vera.terminateAllAgents();
      process.exit(0);
    });

  } catch (error) {
    console.error('Error:', error);
    await vera.terminateAllAgents();
  }
}

monitorBlockchainPatterns().catch(console.error);
```

## Multi-Agent Workflow Example

```typescript
import { VERA, SecurityAgent, OptimizerAgent, AnalysisAgent } from '@vera-ai/sdk';

async function comprehensiveAnalysis(contractAddress: string, sourceCode: string) {
  const vera = new VERA({
    network: 'mainnet-beta',
    apiKey: process.env.VERA_API_KEY
  });

  try {
    console.log('Deploying agents...');

    // Deploy all agents
    const [security, optimizer, analyst] = await Promise.all([
      vera.deployAgent(SecurityAgent, { contractAddress }),
      vera.deployAgent(OptimizerAgent),
      vera.deployAgent(AnalysisAgent)
    ]);

    console.log('Running comprehensive analysis...\n');

    // Run security analysis
    console.log('1. Security Analysis...');
    const securityResults = await security.analyze();
    console.log(`   Security Score: ${securityResults.score}/100`);
    console.log(`   Vulnerabilities: ${securityResults.vulnerabilities.length}`);

    // Run code optimization
    console.log('\n2. Code Optimization...');
    const optimizationResults = await optimizer.optimizeContract({
      sourceCode,
      optimizationGoals: ['gas', 'performance']
    });
    console.log(`   Gas Savings: ${optimizationResults.gasSavings} units`);
    console.log(`   Performance Gain: ${optimizationResults.performanceGain.toFixed(2)}%`);

    // Analyze historical patterns
    console.log('\n3. Pattern Analysis...');
    const patterns = await analyst.analyzeHistorical({
      startTime: Date.now() - 7 * 24 * 60 * 60 * 1000, // Last 7 days
      endTime: Date.now(),
      patterns: ['unusual-volume', 'mev']
    });
    console.log(`   Patterns Detected: ${patterns.length}`);

    // Generate comprehensive report
    const report = {
      timestamp: new Date().toISOString(),
      contractAddress,
      security: {
        score: securityResults.score,
        riskLevel: securityResults.riskLevel,
        vulnerabilities: securityResults.vulnerabilities.length
      },
      optimization: {
        gasSavings: optimizationResults.gasSavings,
        performanceGain: optimizationResults.performanceGain,
        improvements: optimizationResults.improvements.length
      },
      patterns: {
        detected: patterns.length,
        highConfidence: patterns.filter(p => p.confidence > 0.9).length
      }
    };

    console.log('\n=== Comprehensive Analysis Report ===');
    console.log(JSON.stringify(report, null, 2));

    return report;

  } finally {
    await vera.terminateAllAgents();
  }
}

// Usage
const contractAddress = 'YourContractAddress';
const sourceCode = `/* Your contract code */`;

comprehensiveAnalysis(contractAddress, sourceCode).catch(console.error);
```

## Event Handling Example

```typescript
import { VERA, SecurityAgent } from '@vera-ai/sdk';

async function eventHandlingExample() {
  const vera = new VERA({ network: 'devnet' });

  // Subscribe to events
  vera.on('initialized', (event) => {
    console.log('VERA initialized:', event.data);
  });

  vera.on('agentDeployed', (event) => {
    console.log('Agent deployed:', event.data.agent.id);
  });

  vera.on('taskCompleted', (event) => {
    console.log('Task completed:', {
      taskId: event.data.task.id,
      executionTime: event.data.result.executionTime,
      success: event.data.result.success
    });
  });

  vera.on('agentTerminated', (event) => {
    console.log('Agent terminated:', event.data.agentId);
  });

  try {
    const agent = await vera.deployAgent(SecurityAgent);
    await agent.analyze({ contractAddress: 'test-address' });
  } finally {
    await vera.terminateAllAgents();
  }
}

eventHandlingExample().catch(console.error);
```

## Health Check Example

```typescript
import { VERA } from '@vera-ai/sdk';

async function healthCheckExample() {
  const vera = new VERA({ network: 'mainnet-beta' });

  // Perform health check
  const health = await vera.healthCheck();

  console.log('System Health:', health.status);
  console.log('Active Agents:', health.agents);
  console.log('Connection:', health.connection ? 'OK' : 'Failed');

  if (health.status !== 'healthy') {
    console.warn('System is not fully healthy!');
  }
}

healthCheckExample().catch(console.error);
```
