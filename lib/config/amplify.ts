import { Amplify } from 'aws-amplify';

// Configure Amplify with environment variables
const awsConfig = {
  Auth: {
    Cognito: {
      userPoolId: process.env.NEXT_PUBLIC_USER_POOL_ID || '',
      userPoolClientId: process.env.NEXT_PUBLIC_CLIENT_ID || '',
      region: process.env.NEXT_PUBLIC_AWS_REGION || 'us-east-1',
    },
  },
};

// Initialize Amplify
try {
  Amplify.configure(awsConfig);
} catch (error) {
  // Amplify already configured or configuration error - ignore in test environments
  console.debug('Amplify configuration:', error);
}

export default awsConfig;
