from flask import Flask, jsonify, request

app = Flask(__name__)
orders = []

@app.get('/orders')
def list_orders():
    return jsonify(orders)

@app.post('/orders')
def create_order():
    data = request.get_json(silent=True) or {}
    if not data.get('name'):
        return jsonify({'message': 'name is required'}), 400
    order = {'id': len(orders) + 1, 'name': data['name']}
    orders.append(order)
    return jsonify(order), 201

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5000)
