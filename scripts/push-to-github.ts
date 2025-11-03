import { Octokit } from '@octokit/rest';

let connectionSettings: any;

async function getAccessToken() {
  if (connectionSettings && connectionSettings.settings.expires_at && new Date(connectionSettings.settings.expires_at).getTime() > Date.now()) {
    return connectionSettings.settings.access_token;
  }
  
  const hostname = process.env.REPLIT_CONNECTORS_HOSTNAME;
  const xReplitToken = process.env.REPL_IDENTITY 
    ? 'repl ' + process.env.REPL_IDENTITY 
    : process.env.WEB_REPL_RENEWAL 
    ? 'depl ' + process.env.WEB_REPL_RENEWAL 
    : null;

  if (!xReplitToken) {
    throw new Error('X_REPLIT_TOKEN not found for repl/depl');
  }

  connectionSettings = await fetch(
    'https://' + hostname + '/api/v2/connection?include_secrets=true&connector_names=github',
    {
      headers: {
        'Accept': 'application/json',
        'X_REPLIT_TOKEN': xReplitToken
      }
    }
  ).then(res => res.json()).then(data => data.items?.[0]);

  const accessToken = connectionSettings?.settings?.access_token || connectionSettings.settings?.oauth?.credentials?.access_token;

  if (!connectionSettings || !accessToken) {
    throw new Error('GitHub not connected');
  }
  return accessToken;
}

async function getGitHubClient() {
  const accessToken = await getAccessToken();
  return new Octokit({ auth: accessToken });
}

async function main() {
  const octokit = await getGitHubClient();
  
  // Get the authenticated user
  const { data: user } = await octokit.users.getAuthenticated();
  console.log(`Authenticated as: ${user.login}`);
  
  // Create a new repository
  const repoName = 'execpath';
  console.log(`Creating repository: ${repoName}...`);
  
  try {
    const { data: repo } = await octokit.repos.createForAuthenticatedUser({
      name: repoName,
      description: 'ExecPath - Executive Coaching & Learning Platform with AI-powered recommendations',
      private: false,
      auto_init: false,
    });
    
    console.log(`✓ Repository created: ${repo.html_url}`);
    console.log(`\nRepository URL: ${repo.clone_url}`);
    console.log(`Web URL: ${repo.html_url}`);
  } catch (error: any) {
    if (error.status === 422) {
      console.log(`Repository '${repoName}' already exists.`);
      const { data: repo } = await octokit.repos.get({
        owner: user.login,
        repo: repoName,
      });
      console.log(`Using existing repository: ${repo.html_url}`);
      console.log(`\nRepository URL: ${repo.clone_url}`);
      console.log(`Web URL: ${repo.html_url}`);
    } else {
      throw error;
    }
  }
}

main().catch(console.error);
