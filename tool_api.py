from flask import Flask, jsonify, request, send_from_directory, Response
from github_tool import *
import os
from flask_cors import CORS
# Serve frontend files from the 'frontend' directory (same origin)
frontend_dir = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'frontend')
app = Flask(__name__)
CORS(app)

@app.route('/')
def stat():
    return jsonify (
        {
            "status" : "success"
        }
    )
    # return send_from_directory(frontend_dir, 'index.html')

@app.route('/github_search', methods=['POST'])
def search():
    data = request.get_json()
    
    # 1. Handle case where no JSON payload is sent
    if not data:
        return jsonify({"error": "Missing JSON request body"}), 400
        
    try:
        query = data.get('search_query')
        # 2. FIXED: data.get() does not accept 'default' or 'type' arguments
        num_of_repos = int(data.get('max_num', 10))

    except (ValueError, TypeError) as e:
        return jsonify({"error": "max_num must be an integer"}), 400
    except Exception as e:
        # 3. FIXED: Converted exception object 'e' to a string so it can be JSON serialized
        return jsonify({"error": str(e)}), 400
    
    # 4. Check if the required query parameter is present
    if not query:
        return jsonify({"error": "search_query is required"}), 400
    
    response = search_github_projects(query, num_of_repos)
    
    # 5. Ensure response is a dictionary or list before returning, or use jsonify(response)
    return jsonify(response), 200

if __name__ == '__main__':
    app.run(debug=True)
