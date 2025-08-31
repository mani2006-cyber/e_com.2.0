from flask import Flask, request, redirect, url_for, render_template, flash
import json
import random

app = Flask(__name__)
app.secret_key = '12345'  # ✅ Fixed typo



def load_data():
    try:
        with open('data.json', 'r', encoding='utf-8') as f:
            return json.load(f)
    except (FileNotFoundError, json.JSONDecodeError):
        return []
    


def save_data(data):
    try:
        with open('data.json', 'w', encoding='utf-8') as f:
            json.dump(data, f, indent=4)
    except Exception as e:
        flash(f'Error saving data: {e}', 'danger')



@app.route('/')
def webpage():
    return render_template('webpage.html')



import random

@app.route('/index')
def index():
    data = load_data()  
    categories = ["MEN", "WOMEN", "ELECTRICAL", "F" , "MEDICAN"]
    
    # Filter data by category
    cat_data = {cat: [item for item in data if item["category"].upper() == cat] for cat in categories}
    
    # Select 9 random products per category (if available)
    random_cat_data = {cat: random.sample(items, min(9, len(items))) for cat, items in cat_data.items()}
    random.shuffle(data)
    return render_template('index.html', data=data, cat_data=random_cat_data)


@app.route('/admin')
def admin():
    return render_template('adminlogin.html')



@app.route('/adminlogin', methods=['GET', 'POST'])
def adminlogin():
    if request.method == 'POST':
        user = request.form['username']
        password = request.form['password']

        if user == 'admin' and password == '123':
            data = load_data()
            order = load_order()
            return render_template('admin.html' , data=data  , order = order)
        else:
            flash('Your username or password is incorrect. Please check again.', 'danger')
            return redirect(url_for('admin'))
    
    return render_template('webpage.html')  # This was missing before!


@app.route('/adminhome')
def adminhome():
    data = load_data()
    order = load_order()
    return render_template('admin.html' , data=data , order=order)


@app.route('/add', methods = ['GET', 'POST'])
def add():
    if request.method == 'POST':
        data = load_data()
        new_id = request.form['id']  # ✅ Prevents KeyError

        if not new_id:
            flash('ID is required!', 'danger')
            return redirect(url_for('index'))

        if any(record['id'] == new_id for record in data):
            flash(f'Your ID {new_id} already exists', 'danger')
            return redirect(url_for('index'))

        record = {
            'id': new_id,
            'category' : request.form['category'],
            'url': request.form['url'],
            'name': request.form['name'],
            'mrp': request.form['mrp'],
            'price': request.form['price'],
            'stcok' : request.form ['stcok'] , 
            'details': request.form['details']
        }

        data.append(record)
        save_data(data)

        flash('Your data was stored successfully', 'success')
        return redirect(url_for('adminhome'))  # ✅ Correct redirect

    return render_template('add.html')

@app.route('/delete/<string:id>' , methods= ['POST'])
def delete(id):
    data = load_data()
     
    data = [record for record in data if record['id'] !=id]
    
    save_data(data) 
    return redirect(url_for('adminhome'))

@app.route('/edit/<string:id>', methods=['GET', 'POST'])
def edit(id):
    data = load_data()
    for record in data:
        if record['id'] == id:
            if request.method == 'POST':
                record['id'] = request.form['id']
                record['name'] = request.form['name']
                record['url'] = request.form['url']
                record['details'] = request.form['details']
                record['mrp'] = request.form['mrp']
                record['stcok'] : request.form ['stcok']
                record['price']=request.form['price']
                save_data(data)
                flash('Your data was successfully updated', 'success')
                return redirect(url_for('adminhome'))  # Fixed this line

            return render_template('edit.html', record=record)
    return redirect(url_for('adminhome'))

@app.route('/orderdetails')
def orderdetails():
    return render_template('order.html')

def load_order():
    try :
        with open('order.json' , 'r' , encoding='utf-8') as f :
            data = json.load(f)
            return data
    except(FileNotFoundError , json.JSONDecodeError):
        return []

def save_order(data): 
    try :
        with open('order.json' , 'w' ,encoding='utf-8') as f :
            json.dump(data , f ,indent=4)
    except Exception as e:
        flash(f'Error saving data: {e}', 'danger')

@app.route('/details' , methods = ['POST' ,'GET'])
def details():
    if request.method == 'POST' :
        address = {
            'username' : request.form['name'],
            'phone':request.form['phone'],
            'pin' : request.form['pincode'],
            'address': request.form['address'],
            'state' : request.form['state'],
            'status' : 'pending'
        }

        data = load_order()
        data.append(address)
        save_order(data)
        previous_page = request.referrer
        flash('your order was conformed' , 'success')
        return render_template('conform.html')
        
    return render_template('order.html')

@app.route('/back')
def back():
    return redirect(url_for('index'))

@app.route('/conform/<string:id>' , methods = ['POST' , 'GET'])
def conform(id):
    order = load_order()
    for record in order:
        if record['username'] == id :
            record['status']='confirmed'
            save_order(order)
            return redirect(url_for('adminhome'))
    return render_template('admin.html')

@app.route('/cancel/<string:id>' , methods = ['POST' , 'GET'])
def cancel(id):
    order = load_order()
    for record in order:
        if record['username'] == id :
            record['status']='canceled'
            save_order(order)
            return redirect(url_for('adminhome'))
    return render_template('admin.html')

@app.route('/logout')
def logout():
    return redirect(url_for('admin'))



if __name__ == '__main__':
    app.run(debug=True , port=5000)
