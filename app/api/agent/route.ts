import { NextRequest, NextResponse } from 'next/server';
import { openai, MODEL, PROVIDER_INFO } from '@/lib/openai';
import { buildImprovedPrompt, UserContext } from '@/lib/prompts';

// Tool definitions for OpenAI
const tools = [
  {
    type: 'function' as const,
    function: {
      name: 'checkRegistered',
      description: 'Check if a user is registered in the system. Must be called FIRST before any other action.',
      parameters: {
        type: 'object',
        properties: {
          userId: {
            type: 'string',
            description: 'The unique identifier of the user to check',
          },
        },
        required: ['userId'],
      },
    },
  },
  {
    type: 'function' as const,
    function: {
      name: 'storeComplaint',
      description: 'Store a customer complaint and create a support ticket. Only call this if user is registered.',
      parameters: {
        type: 'object',
        properties: {
          userId: {
            type: 'string',
            description: 'The unique identifier of the registered user',
          },
          complaint: {
            type: 'string',
            description: 'The detailed complaint text from the customer',
          },
        },
        required: ['userId', 'complaint'],
      },
    },
  },
  {
    type: 'function' as const,
    function: {
      name: 'checkTicketStatus',
      description: 'Check the status of a ticket by ticketId or get all tickets for a userId. Use this when customer asks about their ticket status.',
      parameters: {
        type: 'object',
        properties: {
          ticketId: {
            type: 'string',
            description: 'The ticket ID to check (e.g., TKT-1234567890-ABC123)',
          },
          userId: {
            type: 'string',
            description: 'The user ID to get all their tickets',
          },
        },
      },
    },
  },
];

// Execute tool calls
async function executeToolCall(toolName: string, args: any) {
  console.log(`🔧 Executing tool: ${toolName}`, args);

  if (toolName === 'checkRegistered') {
    const response = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000'}/api/check-registered`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ userId: args.userId }),
    });
    return await response.json();
  }

  if (toolName === 'storeComplaint') {
    const response = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000'}/api/store`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ 
        userId: args.userId, 
        complaint: args.complaint 
      }),
    });
    return await response.json();
  }

  if (toolName === 'checkTicketStatus') {
    const response = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000'}/api/ticket-status`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ 
        ticketId: args.ticketId,
        userId: args.userId
      }),
    });
    return await response.json();
  }

  throw new Error(`Unknown tool: ${toolName}`);
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { message, context } = body;

    if (!message) {
      return NextResponse.json(
        { error: 'Message is required' },
        { status: 400 }
      );
    }

    console.log('💬 User message:', message);
    console.log('📝 Using improved prompt with context');
    console.log('🤖 AI Provider:', PROVIDER_INFO.provider, '| Model:', PROVIDER_INFO.model);
    
    // Log context if available
    if (context) {
      console.log('🔍 Context:', {
        userId: context.userId,
        userName: context.userName,
        registrationStatus: context.registrationStatus,
        conversationHistoryLength: context.conversationHistory?.length || 0
      });
    }

    // Build dynamic prompt with context
    const systemPrompt = buildImprovedPrompt(context as UserContext);

    const messages: any[] = [
      {
        role: 'system',
        content: systemPrompt,
      },
      {
        role: 'user',
        content: message,
      },
    ];

    let response = await openai.chat.completions.create({
      model: MODEL,
      messages,
      tools,
      tool_choice: 'auto',
    });

    let iterationCount = 0;
    const maxIterations = 10;
    
    // Track extracted data from tool calls
    let extractedUserId = context?.userId;
    let extractedUserName = context?.userName;
    let extractedRegistrationStatus = context?.registrationStatus;

    // Handle multiple tool calls
    while (response.choices[0].finish_reason === 'tool_calls' && iterationCount < maxIterations) {
      iterationCount++;
      console.log(`🔄 Iteration ${iterationCount}`);

      const toolCalls = response.choices[0].message.tool_calls;
      
      if (!toolCalls) break;

      // Add assistant message with tool calls
      messages.push(response.choices[0].message);

      // Execute each tool call
      for (const toolCall of toolCalls) {
        if (toolCall.type !== 'function') continue;
        
        const functionName = toolCall.function.name;
        const functionArgs = JSON.parse(toolCall.function.arguments);

        console.log(`📞 Calling function: ${functionName}`, functionArgs);

        try {
          const result = await executeToolCall(functionName, functionArgs);
          
          console.log(`✅ Function result:`, result);

          // Extract data for context
          if (functionName === 'checkRegistered') {
            extractedUserId = functionArgs.userId;
            extractedRegistrationStatus = result.registered ? 'registered' : 'unregistered';
            extractedUserName = result.userName;
          }

          // Add tool response to messages
          messages.push({
            role: 'tool',
            tool_call_id: toolCall.id,
            content: JSON.stringify(result),
          });
        } catch (error) {
          console.error(`❌ Error executing tool ${functionName}:`, error);
          messages.push({
            role: 'tool',
            tool_call_id: toolCall.id,
            content: JSON.stringify({ 
              error: 'Tool execution failed',
              details: error instanceof Error ? error.message : 'Unknown error'
            }),
          });
        }
      }

      // Get next response from AI
      response = await openai.chat.completions.create({
        model: MODEL,
        messages,
        tools,
        tool_choice: 'auto',
      });
    }

    const finalMessage = response.choices[0].message.content;
    
    console.log('✨ Final response:', finalMessage);

    return NextResponse.json({
      success: true,
      response: finalMessage,
      iterations: iterationCount,
      provider: PROVIDER_INFO.provider,
      model: PROVIDER_INFO.model,
      // Return extracted context data
      userId: extractedUserId,
      userName: extractedUserName,
      registrationStatus: extractedRegistrationStatus,
    });

  } catch (error) {
    console.error('❌ Error in agent route:', error);
    return NextResponse.json(
      { 
        error: 'Internal server error',
        details: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    );
  }
}
