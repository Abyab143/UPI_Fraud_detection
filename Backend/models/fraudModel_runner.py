#!/usr/bin/env python3
import sys
import json
from fraudModel import get_fraud_model

def main():
    if len(sys.argv) < 2:
        print(json.dumps({'error': 'No action provided'}))
        return

    try:
        payload = json.loads(sys.argv[1])
        action = payload.get('action')
        data = payload.get('payload', {})

        model = get_fraud_model()

        if action == 'predict':
            result = model.predict(data)
            print(json.dumps({'prediction': result}))

        elif action == 'retrain':
            correct_label = data.get('correct_label', 0)
            transaction_data = {
                'amount': data.get('amount'),
                'time_of_day': data.get('time_of_day'),
                'merchant_category': data.get('merchant_category'),
                'location_risk': data.get('location_risk')
            }
            model.partial_fit(transaction_data, correct_label)
            print(json.dumps({'status': 'Model retrained successfully'}))

        elif action == 'get_samples':
            n_samples = data.get('n_samples', 5)
            samples = model.get_sample_transactions(n_samples)
            print(json.dumps({'samples': samples}))

        else:
            print(json.dumps({'error': f'Unknown action: {action}'}))

    except json.JSONDecodeError as e:
        print(json.dumps({'error': f'JSON parse error: {str(e)}'}))
    except Exception as e:
        print(json.dumps({'error': str(e)}))

if __name__ == '__main__':
    main()
