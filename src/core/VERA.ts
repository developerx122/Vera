/**
 * VERA - Neural AI Agent Network
 * Main SDK Class
 */

import { Connection, PublicKey } from '@solana/web3.js';
import {
  VERAConfig,
  Agent,
  AgentType,
  AgentStatus,
  Task,
  TaskResult,
  DeploymentResult,
  VERAEvent,
  EventHandler,
  VERAError
} from '../types';

export class VERA {
  private connection: Connection;
  private config: VERAConfig;
  private agents: Map<string, Agent>;
  private eventHandlers: Map<string, EventHandler[]>;

  constructor(config: VERAConfig = { network: 'mainnet-beta' }) {
    this.config = config;
    this.connection = config.connection || this.createConnection(config.network);
    this.agents = new Map();
    this.eventHandlers = new Map();
    
    this.initialize();
  }

  /**
   * Initialize VERA SDK
   */
  private async initialize(): Promise<void> {
    console.log('VERA Neural AI Agent Network initialized');
    this.emit('initialized', { timestamp: Date.now() });
  }

  /**
   * Create Solana connection based on network
   */
  private createConnection(network: string): Connection {
    const endpoints = {
      'mainnet-beta': 'https://api.mainnet-beta.solana.com',
      'testnet': 'https://api.testnet.solana.com',
      'devnet': 'https://api.devnet.solana.com'
    };

    return new Connection(
      endpoints[network as keyof typeof endpoints] || endpoints['mainnet-beta'],
      'confirmed'
    );
  }

  /**
   * Deploy an AI agent
   */
  async deployAgent<T extends Agent>(
    AgentClass: new (config: any) => T,
    agentConfig?: any
  ): Promise<T> {
    try {
      const agent = new AgentClass({
        ...this.config.agentConfig,
        ...agentConfig,
        connection: this.connection
      });

      const deploymentResult = await agent.deploy();

      if (deploymentResult.status === 'success') {
        this.agents.set(agent.id, agent);
        this.emit('agentDeployed', { agent, result: deploymentResult });
        return agent;
      } else {
        throw new VERAError(
          'Agent deployment failed',
          'DEPLOYMENT_FAILED',
          deploymentResult
        );
      }
    } catch (error) {
      throw new VERAError(
        'Failed to deploy agent',
        'DEPLOYMENT_ERROR',
        error
      );
    }
  }

  /**
   * Get deployed agent by ID
   */
  getAgent(agentId: string): Agent | undefined {
    return this.agents.get(agentId);
  }

  /**
   * Get all deployed agents
   */
  getAllAgents(): Agent[] {
    return Array.from(this.agents.values());
  }

  /**
   * Get agents by type
   */
  getAgentsByType(type: AgentType): Agent[] {
    return this.getAllAgents().filter(agent => agent.type === type);
  }

  /**
   * Execute a task using the best available agent
   */
  async executeTask(task: Task): Promise<TaskResult> {
    const agent = this.selectAgentForTask(task);
    
    if (!agent) {
      throw new VERAError(
        'No suitable agent found for task',
        'NO_AGENT_AVAILABLE',
        { taskType: task.type }
      );
    }

    try {
      const result = await agent.execute(task);
      this.emit('taskCompleted', { task, result });
      return result;
    } catch (error) {
      throw new VERAError(
        'Task execution failed',
        'EXECUTION_ERROR',
        { task, error }
      );
    }
  }

  /**
   * Select the best agent for a given task
   */
  private selectAgentForTask(task: Task): Agent | undefined {
    const agents = task.agentType 
      ? this.getAgentsByType(task.agentType)
      : this.getAllAgents();

    // Filter agents that are available and capable
    const availableAgents = agents.filter(
      agent => agent.status === AgentStatus.IDLE || agent.status === AgentStatus.ACTIVE
    );

    // For now, return the first available agent
    // In production, this would use more sophisticated selection logic
    return availableAgents[0];
  }

  /**
   * Terminate an agent
   */
  async terminateAgent(agentId: string): Promise<void> {
    const agent = this.agents.get(agentId);
    
    if (!agent) {
      throw new VERAError(
        'Agent not found',
        'AGENT_NOT_FOUND',
        { agentId }
      );
    }

    await agent.terminate();
    this.agents.delete(agentId);
    this.emit('agentTerminated', { agentId });
  }

  /**
   * Terminate all agents
   */
  async terminateAllAgents(): Promise<void> {
    const terminationPromises = Array.from(this.agents.keys()).map(
      agentId => this.terminateAgent(agentId)
    );
    
    await Promise.all(terminationPromises);
  }

  /**
   * Subscribe to events
   */
  on(eventType: string, handler: EventHandler): void {
    if (!this.eventHandlers.has(eventType)) {
      this.eventHandlers.set(eventType, []);
    }
    this.eventHandlers.get(eventType)!.push(handler);
  }

  /**
   * Unsubscribe from events
   */
  off(eventType: string, handler: EventHandler): void {
    const handlers = this.eventHandlers.get(eventType);
    if (handlers) {
      const index = handlers.indexOf(handler);
      if (index > -1) {
        handlers.splice(index, 1);
      }
    }
  }

  /**
   * Emit an event
   */
  private emit(eventType: string, data: any): void {
    const handlers = this.eventHandlers.get(eventType);
    if (handlers) {
      const event: VERAEvent = {
        type: eventType,
        timestamp: Date.now(),
        data
      };
      handlers.forEach(handler => handler(event));
    }
  }

  /**
   * Get connection instance
   */
  getConnection(): Connection {
    return this.connection;
  }

  /**
   * Get network configuration
   */
  getNetwork(): string {
    return this.config.network;
  }

  /**
   * Health check
   */
  async healthCheck(): Promise<{
    status: 'healthy' | 'degraded' | 'unhealthy';
    agents: number;
    connection: boolean;
  }> {
    try {
      await this.connection.getVersion();
      return {
        status: 'healthy',
        agents: this.agents.size,
        connection: true
      };
    } catch (error) {
      return {
        status: 'unhealthy',
        agents: this.agents.size,
        connection: false
      };
    }
  }
}

export default VERA;
