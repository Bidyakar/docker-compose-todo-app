from flask import Flask, jsonify, request
from business import get_data

app = Flask(__name__)
data_store = get_data()
todo_items = []

@app.route('/')
def index():
    return jsonify({'service': 'backend', 'status': 'ok', 'api': '/api'})

@app.route('/api', methods=['GET', 'POST'])
def api():
    if request.method == 'POST':
        payload = request.get_json(silent=True)
        if not isinstance(payload, dict) or not isinstance(payload.get('value'), str):
            return jsonify({'error': 'Provide a string value.'}), 400

        value = payload['value'].strip()
        if not value:
            return jsonify({'error': 'Value cannot be empty.'}), 400

        data_store.append(value)
        return jsonify({'data': data_store}), 201

    return jsonify({'data': data_store})

@app.route('/submittodoitem', methods=['POST'])
def submit_todo_item():
    payload = request.get_json(silent=True)
    if not isinstance(payload, dict):
        return jsonify({'error': 'Provide a JSON object.'}), 400

    item_name = payload.get('itemName')
    item_description = payload.get('itemDescription')
    if not isinstance(item_name, str) or not item_name.strip():
        return jsonify({'error': 'Item name must be a non-empty string.'}), 400
    if not isinstance(item_description, str) or not item_description.strip():
        return jsonify({'error': 'Item description must be a non-empty string.'}), 400

    item = {
        'itemName': item_name.strip(),
        'itemDescription': item_description.strip(),
    }
    todo_items.append(item)
    return jsonify({
        'success': True,
        'message': 'To-Do item submitted successfully.',
        'item': item,
    }), 201

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=8000)