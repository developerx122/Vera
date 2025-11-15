# VERA API Reference

## Table of Contents

- [Core Classes](#core-classes)
- [Agent Classes](#agent-classes)
- [Type Definitions](#type-definitions)
- [Error Handling](#error-handling)

## Core Classes

### VERA

Main SDK class for interacting with the VERA network.

#### Constructor

```typescript
new VERA(config?: VERAConfig)
```

**Parameters:**
- `config` (VERAConfig, optional): Configuration object
  - `network`: 'mainnet-beta' | 'testnet' | 'devnet'
  - `apiKey`: Optional API key for enhanced features
  - `connection`: Optional Solana Connection instance
  - `agentConfig`: Optional default agent configuration

**Example:**
```typescript
import { VERA } from '@vera-ai/sdk';

const vera = new VERA({
  network: 'mainnet-beta',
  apiKey: process.env.VERA_API_KEY
});
```

#### Methods

##### deployAgent()

Deploy an AI agent to the network.

```typescript
async deployAgent<T extends Agent>(
  AgentClass: new (config: any) => T,
  agentConfig?: any
): Promise<T>
```

**Parameters:**
- `AgentClass`: Agent class to deploy (SecurityAgent, OptimizerAgent, AnalysisAgent)
- `agentConfig`: Configuration for the agent

**Returns:** Promise<Agent> - Deployed agent instance

**Example:**
```typescript
import { SecurityAgent } from '@vera-ai/sdk';

const securityAgent = await vera.deployAgent(SecurityAgent, {
  contractAddress: 'YourContractAddress',
  analysisDepth: 'comprehensive'
});
```

##### getAgent()

Retrieve a deployed agent by ID.

```typescript
getAgent(agentId: string): Agent | undefined
```

##### getAllAgents()

Get all deployed agents.

```typescript
getAllAgents(): Agent[]
```

##### getAgentsByType()

Get agents filtered by type.

```typescript
getAgentsByType(type: AgentType): Agent[]
```

##### executeTask()

Execute a task using the best available agent.

```typescript
async executeTask(task: Task): Promise<TaskResult>
```

##### terminateAgent()

Terminate a specific agent.

```typescript
async terminateAgent(agentId: string): Promise<void>
```

##### terminateAllAgents()

Terminate all deployed agents.

```typescript
async terminateAllAgents(): Promise<void>
```

##### on()

Subscribe to events.

```typescript
on(eventType: string, handler: EventHandler): void
```

**Event Types:**
- `initialized`: SDK initialized
- `agentDeployed`: New agent deployed
- `taskCompleted`: Task execution completed
- `agentTerminated`: Agent terminated

##### off()

Unsubscribe from events.

```typescript
off(eventType: string, handler: EventHandler): void
```

##### healthCheck()

Check system health status.

```typescript
async healthCheck(): Promise<{
  status: 'healthy' | 'degraded' | 'unhealthy';
  agents: number;
  connection: boolean;
}>
```

## Agent Classes

### SecurityAgent

AI-powered security analysis agent.

#### Constructor

```typescript
new SecurityAgent(config: {
  connection: Connection;
  contractAddress?: string | PublicKey;
  analysisDepth?: 'basic' | 'standard' | 'comprehensive';
})
```

#### Methods

##### analyze()

Perform security analysis on a smart contract.

```typescript
async analyze(config?: SecurityAnalysisConfig): Promise<SecurityAnalysisResult>
```

**Parameters:**
- `config.contractAddress`: Contract to analyze
- `config.analysisDepth`: Level of analysis depth
- `config.includeHistorical`: Include historical vulnerability data

**Returns:**
```typescript
{
  score: number;              // 0-100 security score
  vulnerabilities: Vulnerability[];
  recommendations: Recommendation[];
  riskLevel: 'low' | 'medium' | 'high' | 'critical';
  timestamp: number;
  verificationProof: string;
}
```

**Example:**
```typescript
const results = await securityAgent.analyze({
  contractAddress: '7xKX...aBcD',
  analysisDepth: 'comprehensive',
  includeHistorical: true
});

console.log('Security Score:', results.score);
results.vulnerabilities.forEach(vuln => {
  console.log(`${vuln.severity}: ${vuln.description}`);
});
```

### OptimizerAgent

AI-powered code optimization agent.

#### Constructor

```typescript
new OptimizerAgent(config: {
  connection: Connection;
})
```

#### Methods

##### optimizeContract()

Optimize smart contract code.

```typescript
async optimizeContract(config: OptimizationConfig): Promise<OptimizationResult>
```

**Parameters:**
- `config.sourceCode`: Source code to optimize
- `config.language`: Programming language (rust, typescript, solidity)
- `config.optimizationGoals`: Array of optimization goals
- `config.constraints`: Optimization constraints

**Optimization Goals:**
- `'gas'`: Optimize for lower gas usage
- `'performance'`: Optimize for faster execution
- `'security'`: Enhance security posture
- `'readability'`: Improve code readability
- `'size'`: Reduce compiled size

**Returns:**
```typescript
{
  code: string;              // Optimized code
  gasSavings: number;        // Estimated gas savings
  performanceGain: number;   // Performance improvement %
  improvements: Improvement[];
  metrics: OptimizationMetrics;
  verificationProof: string;
}
```

**Example:**
```typescript
const optimized = await optimizerAgent.optimizeContract({
  sourceCode: contractCode,
  language: 'rust',
  optimizationGoals: ['gas', 'security'],
  constraints: {
    preserveReadability: true
  }
});

console.log('Gas Savings:', optimized.gasSavings);
console.log('Optimized Code:\n', optimized.code);
```

### AnalysisAgent

AI-powered pattern analysis agent.

#### Constructor

```typescript
new AnalysisAgent(config: {
  connection: Connection;
})
```

#### Methods

##### monitorPatterns()

Start real-time pattern monitoring.

```typescript
async monitorPatterns(config: PatternMonitoringConfig): Promise<void>
```

**Parameters:**
- `config.scope`: Monitoring scope (network, program, account, transaction)
- `config.patterns`: Array of pattern types to monitor
- `config.threshold`: Confidence threshold (0-1)
- `config.onDetection`: Callback function for detected patterns

**Pattern Types:**
- `'flash-loans'`
- `'mev'`
- `'wash-trading'`
- `'sandwich-attack'`
- `'front-running'`
- `'pump-dump'`
- `'rug-pull'`
- `'unusual-volume'`

**Example:**
```typescript
await analysisAgent.monitorPatterns({
  scope: 'network',
  patterns: ['flash-loans', 'mev', 'unusual-volume'],
  threshold: 0.85,
  onDetection: (pattern) => {
    console.log('Pattern detected:', pattern.type);
    console.log('Confidence:', pattern.confidence);
    console.log('Description:', pattern.description);
  }
});
```

##### stopMonitoring()

Stop pattern monitoring.

```typescript
stopMonitoring(): void
```

##### getDetectedPatterns()

Retrieve all detected patterns.

```typescript
getDetectedPatterns(): DetectedPattern[]
```

##### analyzeHistorical()

Analyze historical data for patterns.

```typescript
async analyzeHistorical(params: {
  startTime: number;
  endTime: number;
  patterns: PatternType[];
}): Promise<DetectedPattern[]>
```

## Type Definitions

### VERAConfig

```typescript
interface VERAConfig {
  network: 'mainnet-beta' | 'testnet' | 'devnet';
  apiKey?: string;
  connection?: Connection;
  agentConfig?: AgentConfig;
}
```

### AgentType

```typescript
enum AgentType {
  SECURITY = 'security',
  OPTIMIZER = 'optimizer',
  ANALYSIS = 'analysis',
  PREDICTION = 'prediction',
  CUSTOM = 'custom'
}
```

### Vulnerability

```typescript
interface Vulnerability {
  id: string;
  type: string;
  severity: 'low' | 'medium' | 'high' | 'critical';
  description: string;
  location: CodeLocation;
  impact: string;
  remediation: string;
  cveId?: string;
}
```

### DetectedPattern

```typescript
interface DetectedPattern {
  type: PatternType;
  confidence: number;        // 0-1
  timestamp: number;
  data: any;
  relatedTransactions: string[];
  description: string;
  severity: 'info' | 'warning' | 'alert' | 'critical';
}
```

### Task

```typescript
interface Task {
  id: string;
  type: string;
  priority: 'low' | 'medium' | 'high' | 'critical';
  data: any;
  agentType?: AgentType;
  timeout?: number;
}
```

### TaskResult

```typescript
interface TaskResult {
  taskId: string;
  success: boolean;
  data?: any;
  error?: Error;
  executionTime: number;
  verificationProof: string;
}
```

## Error Handling

### VERAError

Custom error class for VERA-specific errors.

```typescript
class VERAError extends Error {
  constructor(
    message: string,
    public code: string,
    public details?: any
  )
}
```

**Error Codes:**
- `DEPLOYMENT_FAILED`: Agent deployment failed
- `DEPLOYMENT_ERROR`: Error during deployment
- `NO_AGENT_AVAILABLE`: No suitable agent found
- `AGENT_NOT_FOUND`: Requested agent doesn't exist
- `EXECUTION_ERROR`: Task execution failed
- `INVALID_CONFIG`: Invalid configuration provided

**Example:**
```typescript
try {
  const agent = await vera.deployAgent(SecurityAgent, config);
} catch (error) {
  if (error instanceof VERAError) {
    console.error('VERA Error:', error.code);
    console.error('Message:', error.message);
    console.error('Details:', error.details);
  }
}
```

## Best Practices

### 1. Resource Management

Always terminate agents when done:

```typescript
try {
  const agent = await vera.deployAgent(SecurityAgent);
  const results = await agent.analyze();
  // Use results...
} finally {
  await vera.terminateAllAgents();
}
```

### 2. Error Handling

Use try-catch blocks for all async operations:

```typescript
try {
  const results = await agent.analyze(config);
  processResults(results);
} catch (error) {
  if (error instanceof VERAError) {
    handleVERAError(error);
  } else {
    handleGenericError(error);
  }
}
```

### 3. Event Handling

Clean up event listeners:

```typescript
const handler = (event) => console.log(event);
vera.on('taskCompleted', handler);

// Later...
vera.off('taskCompleted', handler);
```

### 4. Configuration

Use environment variables for sensitive data:

```typescript
const vera = new VERA({
  network: process.env.VERA_NETWORK || 'devnet',
  apiKey: process.env.VERA_API_KEY
});
```
