/**
 * VERA SDK Type Definitions
 * Neural AI Agent Network for Blockchain Analysis
 */

import { PublicKey, Connection } from '@solana/web3.js';

// Core VERA Configuration
export interface VERAConfig {
  network: 'mainnet-beta' | 'testnet' | 'devnet';
  apiKey?: string;
  connection?: Connection;
  agentConfig?: AgentConfig;
}

// Agent Configuration
export interface AgentConfig {
  maxConcurrentTasks?: number;
  learningRate?: number;
  modelVersion?: string;
  verificationLevel?: 'basic' | 'standard' | 'comprehensive';
}

// Agent Types
export enum AgentType {
  SECURITY = 'security',
  OPTIMIZER = 'optimizer',
  ANALYSIS = 'analysis',
  PREDICTION = 'prediction',
  CUSTOM = 'custom'
}

// Base Agent Interface
export interface Agent {
  id: string;
  type: AgentType;
  status: AgentStatus;
  capabilities: string[];
  deploy(): Promise<DeploymentResult>;
  execute(task: Task): Promise<TaskResult>;
  terminate(): Promise<void>;
}

export enum AgentStatus {
  IDLE = 'idle',
  DEPLOYING = 'deploying',
  ACTIVE = 'active',
  PROCESSING = 'processing',
  ERROR = 'error',
  TERMINATED = 'terminated'
}

// Security Analysis Types
export interface SecurityAnalysisConfig {
  contractAddress: string | PublicKey;
  analysisDepth: 'basic' | 'standard' | 'comprehensive';
  includeHistorical?: boolean;
  customRules?: SecurityRule[];
}

export interface SecurityRule {
  id: string;
  name: string;
  severity: 'low' | 'medium' | 'high' | 'critical';
  pattern: RegExp | string;
  description: string;
}

export interface SecurityAnalysisResult {
  score: number; // 0-100
  vulnerabilities: Vulnerability[];
  recommendations: Recommendation[];
  riskLevel: 'low' | 'medium' | 'high' | 'critical';
  timestamp: number;
  verificationProof: string;
}

export interface Vulnerability {
  id: string;
  type: string;
  severity: 'low' | 'medium' | 'high' | 'critical';
  description: string;
  location: CodeLocation;
  impact: string;
  remediation: string;
  cveId?: string;
}

export interface CodeLocation {
  file?: string;
  line?: number;
  column?: number;
  snippet?: string;
}

// Code Optimization Types
export interface OptimizationConfig {
  sourceCode: string;
  language?: 'rust' | 'typescript' | 'solidity';
  optimizationGoals: OptimizationGoal[];
  constraints?: OptimizationConstraints;
}

export type OptimizationGoal = 'gas' | 'performance' | 'security' | 'readability' | 'size';

export interface OptimizationConstraints {
  maxGasIncrease?: number;
  preserveReadability?: boolean;
  maintainCompatibility?: boolean;
}

export interface OptimizationResult {
  code: string;
  gasSavings?: number;
  performanceGain?: number;
  improvements: Improvement[];
  metrics: OptimizationMetrics;
  verificationProof: string;
}

export interface Improvement {
  type: string;
  description: string;
  impact: string;
  beforeAfter?: {
    before: string;
    after: string;
  };
}

export interface OptimizationMetrics {
  gasUsageBefore: number;
  gasUsageAfter: number;
  executionTimeBefore: number;
  executionTimeAfter: number;
  codeComplexityBefore: number;
  codeComplexityAfter: number;
}

// Pattern Analysis Types
export interface PatternMonitoringConfig {
  scope: 'network' | 'program' | 'account' | 'transaction';
  patterns: PatternType[];
  threshold?: number;
  onDetection?: (pattern: DetectedPattern) => void;
}

export type PatternType = 
  | 'flash-loans'
  | 'mev'
  | 'wash-trading'
  | 'sandwich-attack'
  | 'front-running'
  | 'pump-dump'
  | 'rug-pull'
  | 'unusual-volume'
  | 'custom';

export interface DetectedPattern {
  type: PatternType;
  confidence: number; // 0-1
  timestamp: number;
  data: any;
  relatedTransactions: string[];
  description: string;
  severity: 'info' | 'warning' | 'alert' | 'critical';
}

// Neural Network Types
export interface NeuralModel {
  id: string;
  version: string;
  type: ModelType;
  accuracy: number;
  lastTrained: number;
  parameters: number;
}

export enum ModelType {
  PATTERN_RECOGNITION = 'pattern_recognition',
  CODE_ANALYSIS = 'code_analysis',
  SECURITY_AUDIT = 'security_audit',
  OPTIMIZATION = 'optimization',
  PREDICTION = 'prediction'
}

// Task Management
export interface Task {
  id: string;
  type: string;
  priority: 'low' | 'medium' | 'high' | 'critical';
  data: any;
  agentType?: AgentType;
  timeout?: number;
}

export interface TaskResult {
  taskId: string;
  success: boolean;
  data?: any;
  error?: Error;
  executionTime: number;
  verificationProof: string;
}

// Deployment
export interface DeploymentResult {
  agentId: string;
  status: 'success' | 'failed';
  onChainAddress?: PublicKey;
  error?: string;
  timestamp: number;
}

// Recommendations
export interface Recommendation {
  id: string;
  category: string;
  priority: 'low' | 'medium' | 'high';
  title: string;
  description: string;
  implementation?: string;
  estimatedImpact: string;
}

// Verification
export interface VerificationProof {
  hash: string;
  signature: string;
  timestamp: number;
  onChainReference?: string;
}

// Events
export interface VERAEvent {
  type: string;
  timestamp: number;
  data: any;
}

export type EventHandler = (event: VERAEvent) => void;

// Error Types
export class VERAError extends Error {
  constructor(
    message: string,
    public code: string,
    public details?: any
  ) {
    super(message);
    this.name = 'VERAError';
  }
}
