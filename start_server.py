#!/usr/bin/env python
# -*- coding: utf_8 -*-
"""Simple server startup for Windows with error catching."""
import sys
import traceback

def main():
    try:
        from nodejsscan.app import app
        from waitress import serve
        
        print('Starting nodejsscan on http://127.0.0.1:9090')
        print('Press Ctrl+C to stop')
        serve(app, host='127.0.0.1', port=9090, threads=1)
    except KeyboardInterrupt:
        print('\nServer stopped')
    except Exception as e:
        print(f'\nFATAL ERROR: {e}', file=sys.stderr)
        traceback.print_exc()
        input("Press Enter to exit...")
        sys.exit(1)

if __name__ == '__main__':
    main()
