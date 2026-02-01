#!/usr/bin/env python3
"""
MahaRERA Verification API
Flask API to verify RERA numbers against the official Maharashtra RERA website
"""

from flask import Flask, request, jsonify
from flask_cors import CORS
import requests
from bs4 import BeautifulSoup
import sys

app = Flask(__name__)
CORS(app)  # Enable CORS for frontend requests


def extract_form_build_id(html_content):
    """
    Extract the form_build_id from the search page
    Args:
        html_content: HTML string from the search page
    Returns:
        form_build_id string or None
    """
    soup = BeautifulSoup(html_content, 'html.parser')
    form_build_id_input = soup.find('input', {'name': 'form_build_id'})
    if form_build_id_input and 'value' in form_build_id_input.attrs:
        return form_build_id_input['value']
    return None


def search_maharera_projects(search_term):
    """
    Search for MahaRERA projects by name or RERA ID
    Args:
        search_term: Project name or RERA registration number
    Returns:
        List of project dictionaries containing parsed data
    """
    url = "https://maharera.maharashtra.gov.in/projects-search-result"

    # Create a session to maintain cookies
    session = requests.Session()

    headers = {
        'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,image/apng,*/*;q=0.8,application/signed-exchange;v=b3;q=0.7',
        'Accept-Language': 'en-GB,en-US;q=0.9,en;q=0.8',
        'Cache-Control': 'no-cache',
        'Connection': 'keep-alive',
        'Pragma': 'no-cache',
        'Sec-Fetch-Dest': 'document',
        'Sec-Fetch-Mode': 'navigate',
        'Sec-Fetch-Site': 'same-origin',
        'Sec-Fetch-User': '?1',
        'Upgrade-Insecure-Requests': '1',
        'User-Agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/142.0.0.0 Safari/537.36',
        'sec-ch-ua': '"Chromium";v="142", "Google Chrome";v="142", "Not_A Brand";v="99"',
        'sec-ch-ua-mobile': '?0',
        'sec-ch-ua-platform': '"macOS"'
    }

    try:
        # Step 1: GET the search page to establish session and get form_build_id
        headers['Referer'] = 'https://maharera.maharashtra.gov.in/'
        initial_response = session.get(url, headers=headers, timeout=30)
        initial_response.raise_for_status()

        # Extract form_build_id
        form_build_id = extract_form_build_id(initial_response.text)
        if not form_build_id:
            print("Warning: Could not extract form_build_id, using default", file=sys.stderr)
            form_build_id = "form-IDDHuQE9b3vrHSsR1IrhQdRdp7Ug5JLPIfZQ1uo8E6c"

        # Step 2: POST the search form
        payload = {
            'project_type': '0',
            'project_name': search_term,
            'project_location': '',
            'project_completion_date': '',
            'project_state': '27',
            'project_division': '',
            'project_district': '',
            'form_build_id': form_build_id,
            'form_id': 'projects_search_page_form',
            'op': 'Search'
        }

        post_headers = headers.copy()
        post_headers['Content-Type'] = 'application/x-www-form-urlencoded'
        post_headers['Origin'] = 'https://maharera.maharashtra.gov.in'
        post_headers['Referer'] = url

        post_response = session.post(url, headers=post_headers, data=payload, timeout=30)
        post_response.raise_for_status()

        return parse_response(post_response.text)

    except requests.RequestException as e:
        print(f"Error making request: {e}", file=sys.stderr)
        return []


def parse_response(html_content):
    """
    Parse the HTML response to extract project information
    Args:
        html_content: HTML string from the API response
    Returns:
        List of dictionaries containing project data
    """
    soup = BeautifulSoup(html_content, 'html.parser')
    projects = []

    # Find all project cards
    project_cards = soup.find_all('div', class_='row shadow p-3 mb-5 bg-body rounded')

    for card in project_cards:
        project = {}

        # Extract RERA Registration Number
        rera_num = card.find('p', class_='p-0')
        if rera_num:
            project['rera_id'] = rera_num.get_text(strip=True).replace('#', '').strip()

        # Extract Project Name
        title = card.find('h4', class_='title4')
        if title:
            strong_tag = title.find('strong')
            if strong_tag:
                project['name'] = strong_tag.get_text(strip=True)

        # Extract Promoter Name
        promoter = card.find('p', class_='darkBlue bold')
        if promoter:
            project['promoter'] = promoter.get_text(strip=True)

        # Extract State, Pincode, District, Last Modified
        grey_labels = card.find_all('div', class_='greyColor')

        for label in grey_labels:
            label_text = label.get_text(strip=True)
            value_element = label.find_next_sibling()

            if value_element and value_element.name == 'p':
                value = value_element.get_text(strip=True)

                if label_text == 'State':
                    project['state'] = value
                elif label_text == 'Pincode':
                    project['pincode'] = value
                elif label_text == 'District':
                    project['district'] = value
                elif label_text == 'Last Modified':
                    project['last_modified'] = value

        # Only add if we have at least a name
        if 'name' in project:
            projects.append(project)

    return projects


@app.route('/api/verify-rera', methods=['POST'])
def verify_rera():
    """
    API endpoint to verify RERA number
    Expects JSON body: { "reraNumber": "P52100000001" }
    Returns: { "verified": true/false, "project": {...} or null }
    """
    try:
        data = request.get_json()

        if not data or 'reraNumber' not in data:
            return jsonify({
                'error': 'reraNumber is required',
                'verified': False
            }), 400

        rera_number = data['reraNumber'].strip()

        if not rera_number:
            return jsonify({
                'error': 'reraNumber cannot be empty',
                'verified': False
            }), 400

        # Search for the RERA project
        projects = search_maharera_projects(rera_number)

        if not projects:
            return jsonify({
                'verified': False,
                'project': None,
                'message': 'No project found with this RERA number'
            }), 200

        # Check if any of the returned projects match the RERA number exactly
        matched_project = None
        for project in projects:
            if project.get('rera_id', '').lower() == rera_number.lower():
                matched_project = project
                break

        if matched_project:
            return jsonify({
                'verified': True,
                'project': matched_project,
                'message': 'RERA number verified successfully'
            }), 200
        else:
            # Return first project if no exact match but projects were found
            return jsonify({
                'verified': False,
                'project': projects[0] if projects else None,
                'message': 'RERA number not found, but similar projects exist'
            }), 200

    except Exception as e:
        print(f"Error in verify_rera: {str(e)}", file=sys.stderr)
        return jsonify({
            'error': f'Server error: {str(e)}',
            'verified': False
        }), 500


@app.route('/api/search-rera', methods=['POST'])
def search_rera():
    """
    API endpoint to search for RERA projects
    Expects JSON body: { "searchTerm": "PROJECT NAME or RERA NUMBER" }
    Returns: { "projects": [...] }
    """
    try:
        data = request.get_json()

        if not data or 'searchTerm' not in data:
            return jsonify({
                'error': 'searchTerm is required',
                'projects': []
            }), 400

        search_term = data['searchTerm'].strip()

        if not search_term:
            return jsonify({
                'error': 'searchTerm cannot be empty',
                'projects': []
            }), 400

        # Search for projects
        projects = search_maharera_projects(search_term)

        return jsonify({
            'projects': projects,
            'count': len(projects),
            'message': f'Found {len(projects)} project(s)'
        }), 200

    except Exception as e:
        print(f"Error in search_rera: {str(e)}", file=sys.stderr)
        return jsonify({
            'error': f'Server error: {str(e)}',
            'projects': []
        }), 500


@app.route('/health', methods=['GET'])
def health_check():
    """Health check endpoint"""
    return jsonify({'status': 'healthy'}), 200


if __name__ == '__main__':
    # Run on port 5000 by default
    app.run(host='0.0.0.0', port=5000, debug=True)
