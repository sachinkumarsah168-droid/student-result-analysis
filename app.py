from flask import Flask, render_template, request, jsonify

app = Flask(__name__)

# List to store student data
results_db = []

@app.route('/')
def index():
    return render_template('index.html')

@app.route('/add_result', methods=['POST'])
def add_result():
    data = request.json
    # Pass/Fail logic: 40 is the passing mark
    status = "Pass" if int(data['marks']) >= 40 else "Fail"
    
    new_entry = {
        "name": data['name'],
        "subject": data['subject'],
        "marks": data['marks'],
        "status": status
    }
    results_db.append(new_entry)
    return jsonify(new_entry)

@app.route('/get_data')
def get_data():
    return jsonify(results_db)

if __name__ == '__main__':
    app.run(debug=True)