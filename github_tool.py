import os
import json
from github import Github
from dotenv import load_dotenv


load_dotenv()

def search_github_projects(query: str, max_results: int = 5) -> str:
    """
    Searches GitHub exclusively for verified open-source repositories and returns a 
    structured JSON hierarchy: Main JSON -> Query Key & Verified Open-Source Sub-JSONs.
    """
    # keeping the token a secret
    github_token = os.environ.get('search_token')
    
    if not github_token:
        return json.dumps({
            "status": "error", 
            "message": "GITHUB_TOKEN is missing."
        }, indent=2)
        
    g = Github(github_token)
    
    # opensource licenses for filtering
    os_licenses = ["mit", "apache-2.0", "gpl-3.0", "bsd-3-clause", "mpl-2.0", "lgpl-3.0"]
    
    # concate both the search query and the license 
    license_filter = " " + " ".join([f"license:{lic}" for lic in os_licenses])
    final_query = f"{query}{license_filter}"
    
    try:
        # find and sort repos based on rating
        repositories = g.search_repositories(query=final_query, sort="stars", order="desc")
        
        sub_jsons = []
        for repo in repositories:
            # getting only the required number of repos
            if len(sub_jsons) >= max_results:
                break
                
            # 2. find opensource repos only
            if not repo.license or not repo.license.key:
                continue  
                
            # checking if the license is in the license list
            if repo.license.key not in os_licenses:
                continue  
                
            # structure the sub jsons that contain the repos info
            repo_metadata = {
                "id": repo.id,
                "full_name": repo.full_name,
                "description": repo.description,
                "url": repo.html_url,
                "stars": repo.stargazers_count,
                "language": repo.language,
                "license": repo.license.name,  
                "license_key": repo.license.key, 
                "topics": repo.get_topics()[:5]
            }
            sub_jsons.append(repo_metadata)
            
        # building the final json
        general_json = {
            "search_query": query,
            "license_type_filtered": "Verified Open Source Only (OSI)",
            "results_returned": len(sub_jsons),
            "repositories": sub_jsons  
        }
        
        return json.dumps(general_json, indent=2, ensure_ascii=False)

    except Exception as e:
        return json.dumps({
            "status": "error", 
            "message": f"An error occurred while connecting to GitHub: {str(e)}"
        }, indent=2)


