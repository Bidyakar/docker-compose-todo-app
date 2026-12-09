from pathlib import Path


def get_data():
    data_file = Path(__file__).with_name('bb.txt')
    return data_file.read_text(encoding='utf-8').split()