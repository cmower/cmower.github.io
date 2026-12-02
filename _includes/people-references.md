{% for person in site.data.people %}
[{{ person[0] }}]: {{ person[1] }}
{% endfor %}
